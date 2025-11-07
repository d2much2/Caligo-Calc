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
