import type { Express } from "express";
import { createServer, type Server } from "http";
import os from "os";
import fs from "fs";
import path from "path";
import { loadConfig, saveConfig, ensureServeDirectory } from "./config";
import { setupLiveReload } from "./live-reload";
import type { ServerConfig, FileEntry, RequestLog } from "@shared/schema";

// Track server start time
const serverStartTime = new Date();

// Load configuration
let config = loadConfig();
ensureServeDirectory(config.serveDirectory);

// Request logs (in-memory, last 100 requests)
const requestLogs: RequestLog[] = [];
const MAX_LOGS = 100;

// Get local network IP address
function getLocalIpAddress(): string {
  const interfaces = os.networkInterfaces();
  
  for (const name of Object.keys(interfaces)) {
    const netInterface = interfaces[name];
    if (!netInterface) continue;
    
    for (const iface of netInterface) {
      // Skip internal (loopback) and non-IPv4 addresses
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  
  return 'localhost';
}

// Get network interface name
function getNetworkInterface(): string {
  const interfaces = os.networkInterfaces();
  
  for (const name of Object.keys(interfaces)) {
    const netInterface = interfaces[name];
    if (!netInterface) continue;
    
    for (const iface of netInterface) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return name;
      }
    }
  }
  
  return 'unknown';
}

// Helper function to add request log
export function addRequestLog(log: Omit<RequestLog, 'id'>): void {
  const newLog: RequestLog = {
    ...log,
    id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
  };
  
  requestLogs.unshift(newLog);
  if (requestLogs.length > MAX_LOGS) {
    requestLogs.pop();
  }
}

// Export config getter for server initialization
export function getConfig(): ServerConfig {
  return config;
}

export async function registerRoutes(app: Express): Promise<Server> {
  const ipAddress = getLocalIpAddress();
  
  // API endpoint: Get server information
  app.get("/api/server-info", (req, res) => {
    const uptime = Math.floor((Date.now() - serverStartTime.getTime()) / 1000);
    
    res.json({
      ipAddress,
      port: config.port,
      hostname: os.hostname(),
      networkInterface: getNetworkInterface(),
      uptime,
      startTime: serverStartTime.toISOString(),
    });
  });

  // API endpoint: Get available routes
  app.get("/api/routes", (req, res) => {
    const routes = [
      {
        path: "/",
        name: "Home",
        description: "Server dashboard and network information",
      },
      {
        path: "/about",
        name: "About",
        description: "Learn about the local web server",
      },
      {
        path: "/docs",
        name: "Documentation",
        description: "Getting started and usage guides",
      },
      {
        path: "/api",
        name: "API Reference",
        description: "REST API endpoint documentation",
      },
      {
        path: "/files",
        name: "File Browser",
        description: "Browse and download served files",
      },
      {
        path: "/logs",
        name: "Request Logs",
        description: "View HTTP access logs and requests",
      },
      {
        path: "/config",
        name: "Configuration",
        description: "Server settings and preferences",
      },
    ];
    
    res.json(routes);
  });

  // API endpoint: Get server configuration
  app.get("/api/config", (req, res) => {
    res.json(config);
  });

  // API endpoint: Update server configuration
  app.post("/api/config", (req, res) => {
    try {
      const newConfig: ServerConfig = req.body;
      const oldConfig = { ...config };
      
      // Validate the config
      if (newConfig.port && (newConfig.port < 1 || newConfig.port > 65535)) {
        return res.status(400).json({ message: "Port must be between 1 and 65535" });
      }
      
      // Update config
      config = { ...config, ...newConfig };
      saveConfig(config);
      
      // Ensure serve directory exists
      if (newConfig.serveDirectory) {
        ensureServeDirectory(config.serveDirectory);
      }
      
      // Check if restart is needed
      const requiresRestart = newConfig.port !== undefined && newConfig.port !== oldConfig.port;
      
      res.json({ 
        message: requiresRestart 
          ? "Configuration saved. Please restart the server for port changes to take effect."
          : "Configuration updated successfully. Directory changes will apply to new file operations.", 
        config,
        requiresRestart
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to update configuration" });
    }
  });

  // API endpoint: List files in directory
  app.get("/api/files", (req, res) => {
    try {
      const relativePath = (req.query.path as string) || "";
      const fullPath = path.resolve(path.join(config.serveDirectory, relativePath));
      const normalizedServeDir = path.resolve(config.serveDirectory);
      
      // Security: Prevent path traversal using proper path resolution
      const relativeToServe = path.relative(normalizedServeDir, fullPath);
      if (relativeToServe.startsWith('..') || path.isAbsolute(relativeToServe)) {
        return res.status(403).json({ message: "Access denied" });
      }
      
      if (!fs.existsSync(fullPath)) {
        return res.status(404).json({ message: "Directory not found" });
      }
      
      const stats = fs.statSync(fullPath);
      if (!stats.isDirectory()) {
        return res.status(400).json({ message: "Path is not a directory" });
      }
      
      const entries = fs.readdirSync(fullPath);
      const fileEntries: FileEntry[] = entries.map((name) => {
        const entryPath = path.join(fullPath, name);
        const entryStats = fs.statSync(entryPath);
        const relativEntryPath = path.relative(config.serveDirectory, entryPath);
        
        return {
          name,
          path: relativEntryPath.replace(/\\/g, '/'),
          type: entryStats.isDirectory() ? "directory" : "file",
          size: entryStats.isFile() ? entryStats.size : undefined,
          modified: entryStats.mtime.toISOString(),
          extension: entryStats.isFile() ? path.extname(name).slice(1) : undefined,
        };
      });
      
      // Sort: directories first, then files alphabetically
      fileEntries.sort((a, b) => {
        if (a.type !== b.type) {
          return a.type === "directory" ? -1 : 1;
        }
        return a.name.localeCompare(b.name);
      });
      
      res.json({
        currentPath: relativePath,
        entries: fileEntries,
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to list directory" });
    }
  });

  // API endpoint: Get request logs
  app.get("/api/logs", (req, res) => {
    res.json(requestLogs);
  });

  // Serve static files from configured directory
  app.use("/serve", (req, res, next) => {
    const filePath = path.resolve(path.join(config.serveDirectory, req.path));
    const normalizedServeDir = path.resolve(config.serveDirectory);
    
    // Security: Prevent path traversal using proper path resolution
    const relativeToServe = path.relative(normalizedServeDir, filePath);
    if (relativeToServe.startsWith('..') || path.isAbsolute(relativeToServe)) {
      return res.status(403).json({ message: "Access denied" });
    }
    
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      res.sendFile(filePath);
    } else {
      res.status(404).json({ message: "File not found" });
    }
  });

  const httpServer = createServer(app);

  // Set up live reload WebSocket server
  setupLiveReload(httpServer, config);

  return httpServer;
}
