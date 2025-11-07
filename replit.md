# Local Web Server

## Overview

This is a local network web server application designed for serving static pages and providing server information across a local network. Built with a modern tech stack, it features a React-based frontend with a clean, Material Design-inspired interface and an Express backend that exposes server status and network information through REST APIs. The application emphasizes technical clarity and immediate information visibility, making it ideal for development, testing, or sharing content with devices on the same network.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, built using Vite as the bundler

**UI Component System**: 
- Shadcn/ui components based on Radix UI primitives
- Tailwind CSS for styling with a custom design system
- Component library follows the "New York" style variant
- Design philosophy emphasizes technical clarity with a developer-focused aesthetic

**State Management**:
- TanStack Query (React Query) for server state management and API data fetching
- Query client configured with disabled refetching on window focus and infinite stale time for better control over data freshness
- Wouter for lightweight client-side routing

**Design System**:
- Material Design principles adapted for technical/utility applications
- Typography: Inter for primary text, JetBrains Mono for technical information (IPs, ports, routes)
- Consistent spacing scale using Tailwind units (4, 6, 8, 12, 16, 24)
- Responsive grid layouts with mobile-first approach
- Custom color system with HSL-based theming supporting light/dark modes

**Key Pages**:
- Home: Displays server status, network information, and available routes
- Files: File browser interface for navigating and downloading files from the configured directory
- Logs: HTTP access logging UI showing real-time request monitoring with statistics
- Config: Server configuration management for port, serve directory, and live reload settings
- About: Information about the application
- Docs: User documentation
- API Reference: REST API documentation
- 404: Not Found page

### Backend Architecture

**Server Framework**: Express.js with TypeScript

**Architecture Pattern**: REST API with middleware-based request processing

**Request Logging**: Custom middleware that logs API requests with timing information, capturing response JSON and truncating long log lines to 80 characters

**API Endpoints**:
- `/api/server-info`: Returns server network information (IP address, port, hostname, network interface, uptime, start time)
- `/api/routes`: Returns list of available application routes
- `/api/config`: Returns current server configuration (port, serve directory, live reload status)
- `POST /api/config`: Updates server configuration with validation (port changes require restart)
- `/api/files?path=<relativePath>`: Lists files and directories with metadata (name, type, size, modified date)
- `/api/logs`: Returns HTTP request logs with statistics (total, success rate, average response time)
- `/serve/*`: Serves static files from the configured directory with path traversal protection

**Network Information**: Uses Node.js `os` module to dynamically determine local IPv4 network address and interface name

**Development Server**: Vite integration in middleware mode for HMR during development, with custom error handling that exits process on Vite errors

**Configuration System**: 
- Persistent JSON-based configuration file (server-config.json) storing port, serve directory, and live reload settings
- Dynamic configuration updates via API with validation
- Port changes require manual server restart to take effect
- Serve directory changes apply immediately to new file operations
- Configuration loads from file on startup, falling back to defaults

**File Serving**:
- Configurable root directory for serving static files
- Secure path traversal protection using path.resolve() and path.relative() validation
- File browser UI with breadcrumb navigation and folder hierarchy
- Support for file downloads via /serve/* routes
- MIME type detection for proper content delivery

**Live Reload**:
- WebSocket-based communication for real-time file change notifications
- Chokidar file watcher monitoring the configured serve directory
- Automatic browser refresh when files are modified, added, or deleted
- Configurable enable/disable toggle via settings

**Request Logging**:
- In-memory storage of HTTP request logs (last 100 requests)
- Captures method, path, status code, duration, timestamp, and IP address
- Real-time statistics: total requests, success rate (2xx responses), average response time
- UI displays logs in reverse chronological order with color-coded status indicators

### Data Storage Solutions

**Current Implementation**: No persistent database storage required

**Storage Layer**: Minimal `MemStorage` class implements an empty storage interface, as the application serves dynamic system information rather than persistent data

**Data Sources**: All data is generated dynamically from:
- Node.js operating system APIs (network interfaces, uptime)
- Server runtime state (start time, port configuration)
- Static route definitions

**Schema Validation**: Zod schemas defined in shared layer for type-safe API contracts:
- `ServerInfo`: Network and server status information (IP, port, hostname, uptime, start time)
- `Route`: Application route metadata (path, name, description)
- `ServerConfig`: Configuration settings (port, serve directory, live reload toggle)
- `FileItem`: File system entry metadata (name, path, type, size, modified date)
- `RequestLog`: HTTP request log entry (method, path, status, duration, timestamp, IP)
- All schemas provide runtime validation and TypeScript type inference

### External Dependencies

**UI Component Libraries**:
- Radix UI primitives for accessible, unstyled component foundations
- Embla Carousel for carousel functionality
- Lucide React for iconography

**Styling**:
- Tailwind CSS with PostCSS for utility-first styling
- class-variance-authority for component variant management
- clsx and tailwind-merge for conditional class composition

**Form Handling**:
- React Hook Form for form state management
- @hookform/resolvers for schema validation integration

**Date Handling**:
- date-fns for date formatting and manipulation

**Development Tools**:
- Replit-specific plugins for development banner, cartographer, and runtime error overlay
- TypeScript for type safety across the entire codebase
- Drizzle Kit configured for potential future database integration with PostgreSQL

**Build Tools**:
- Vite for frontend bundling with React plugin
- esbuild for backend bundling in production builds
- tsx for TypeScript execution in development

**HTTP Client**: Native Fetch API with custom wrapper functions for API requests with automatic error handling and credential inclusion

**Real-time Communication**:
- WebSocket (ws library) for live reload functionality
- Automatic reconnection handling on client side
- Server-side connection tracking and cleanup
- Custom React hook (use-live-reload) for WebSocket integration

**File System Operations**:
- Chokidar for efficient file watching with debouncing
- Node.js fs module for file/directory operations
- Path utilities for secure file path validation
- MIME type detection for proper content serving

**Package Management**: npm with package-lock.json for dependency locking

## Recent Changes (November 2025)

### Completed Features

1. **Configuration Management System**
   - Created persistent configuration file system
   - Built configuration UI page with form validation
   - Implemented port, serve directory, and live reload settings
   - Added proper restart notifications for port changes

2. **File Browser Interface**
   - Developed secure file listing API with path traversal protection
   - Created beautiful file browser UI with Material Design aesthetics
   - Implemented breadcrumb navigation and folder hierarchy
   - Added file download support via /serve/* routes
   - Included file metadata display (size, modified date, type)

3. **HTTP Access Logging**
   - Implemented request logging middleware capturing all HTTP requests
   - Created logs UI page with statistics dashboard
   - Added real-time metrics: total requests, success rate, average response time
   - Built log viewer with color-coded status indicators

4. **Live Reload Functionality**
   - Integrated WebSocket server for real-time communication
   - Implemented file watcher using Chokidar for the serve directory
   - Created custom React hook for WebSocket connection management
   - Added automatic browser refresh on file changes