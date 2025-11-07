import { WebSocketServer, WebSocket } from "ws";
import type { Server } from "http";
import fs from "fs";
import path from "path";
import type { ServerConfig } from "@shared/schema";

const clients = new Set<WebSocket>();

export function setupLiveReload(httpServer: Server, config: ServerConfig): void {
  if (!config.enableLiveReload) {
    return;
  }

  const wss = new WebSocketServer({ server: httpServer, path: "/ws" });

  wss.on("connection", (ws) => {
    clients.add(ws);
    console.log("Live reload client connected");

    ws.on("close", () => {
      clients.delete(ws);
      console.log("Live reload client disconnected");
    });

    ws.on("error", (error) => {
      console.error("WebSocket error:", error);
      clients.delete(ws);
    });
  });

  // Watch the serve directory for changes
  if (fs.existsSync(config.serveDirectory)) {
    const watcher = fs.watch(
      config.serveDirectory,
      { recursive: true },
      (eventType, filename) => {
        if (filename) {
          console.log(`File changed: ${filename}`);
          notifyClients();
        }
      }
    );

    // Clean up on server shutdown
    process.on("SIGTERM", () => {
      watcher.close();
      clients.forEach(client => client.close());
    });
  }
}

function notifyClients(): void {
  clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify({ type: "reload" }));
    }
  });
}
