// Storage interface for the local web server
// Currently, this server doesn't require persistent storage
// All data is served dynamically from system information

export interface IStorage {
  // No storage methods needed for this application
}

export class MemStorage implements IStorage {
  constructor() {
    // No storage initialization needed
  }
}

export const storage = new MemStorage();
