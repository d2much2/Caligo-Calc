import { z } from "zod";

// Server information schema
export const serverInfoSchema = z.object({
  ipAddress: z.string(),
  port: z.number(),
  hostname: z.string(),
  networkInterface: z.string(),
  uptime: z.number(),
  startTime: z.string(),
});

export type ServerInfo = z.infer<typeof serverInfoSchema>;

// Route information schema
export const routeSchema = z.object({
  path: z.string(),
  name: z.string(),
  description: z.string(),
});

export type Route = z.infer<typeof routeSchema>;

// Routes list schema
export const routesListSchema = z.array(routeSchema);

// Server configuration schema
export const serverConfigSchema = z.object({
  port: z.number().min(1).max(65535),
  serveDirectory: z.string(),
  enableLiveReload: z.boolean(),
});

export type ServerConfig = z.infer<typeof serverConfigSchema>;

// File/Directory entry schema
export const fileEntrySchema = z.object({
  name: z.string(),
  path: z.string(),
  type: z.enum(["file", "directory"]),
  size: z.number().optional(),
  modified: z.string().optional(),
  extension: z.string().optional(),
});

export type FileEntry = z.infer<typeof fileEntrySchema>;

// HTTP request log schema
export const requestLogSchema = z.object({
  id: z.string(),
  method: z.string(),
  path: z.string(),
  statusCode: z.number(),
  duration: z.number(),
  timestamp: z.string(),
  ipAddress: z.string().optional(),
})

export type RequestLog = z.infer<typeof requestLogSchema>;
