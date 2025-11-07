import fs from "fs";
import path from "path";

export interface ServerConfig {
  port: number;
  serveDirectory: string;
  enableLiveReload: boolean;
}

const CONFIG_FILE = path.join(process.cwd(), "server-config.json");

// Use environment port or default 5000 for initial config
const DEFAULT_PORT = parseInt(process.env.PORT || '5000', 10);

const DEFAULT_CONFIG: ServerConfig = {
  port: DEFAULT_PORT,
  serveDirectory: path.join(process.cwd(), "public"),
  enableLiveReload: true,
};

export function loadConfig(): ServerConfig {
  try {
    if (fs.existsSync(CONFIG_FILE)) {
      const data = fs.readFileSync(CONFIG_FILE, "utf-8");
      const config = JSON.parse(data);
      return { ...DEFAULT_CONFIG, ...config };
    }
  } catch (error) {
    console.error("Error reading config file, using defaults:", error);
  }
  
  // Create default config file if it doesn't exist
  saveConfig(DEFAULT_CONFIG);
  return DEFAULT_CONFIG;
}

export function saveConfig(config: ServerConfig): void {
  try {
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2), "utf-8");
  } catch (error) {
    console.error("Error writing config file:", error);
    throw error;
  }
}

export function ensureServeDirectory(directory: string): void {
  if (!fs.existsSync(directory)) {
    fs.mkdirSync(directory, { recursive: true });
  }
}
