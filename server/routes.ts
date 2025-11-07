import type { Express } from "express";
import { createServer, type Server } from "http";
import os from "os";

// Track server start time
const serverStartTime = new Date();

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

export async function registerRoutes(app: Express): Promise<Server> {
  const PORT = 5000;
  const ipAddress = getLocalIpAddress();
  
  // API endpoint: Get server information
  app.get("/api/server-info", (req, res) => {
    const uptime = Math.floor((Date.now() - serverStartTime.getTime()) / 1000);
    
    res.json({
      ipAddress,
      port: PORT,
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
    ];
    
    res.json(routes);
  });

  const httpServer = createServer(app);

  return httpServer;
}
