import { Navigation } from "@/components/navigation";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function ApiReference() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation serverStatus="online" />

      <main className="container mx-auto px-6 py-12 max-w-4xl">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2" data-testid="button-back-home">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Button>
          </Link>
        </div>

        {/* Page Header */}
        <div className="mb-12">
          <div className="flex items-baseline gap-3 mb-4">
            <h1 className="text-4xl font-semibold text-foreground" data-testid="text-page-title">
              API Reference
            </h1>
            <code className="text-sm font-mono text-muted-foreground">/api</code>
          </div>
          <p className="text-lg text-muted-foreground">
            REST API endpoints for server information and routes
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8">
          <Card className="p-8">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-3">
                <Badge variant="secondary" className="font-mono">GET</Badge>
                <code className="text-lg font-mono text-foreground">/api/server-info</code>
              </div>
              <p className="text-base text-muted-foreground">
                Retrieves current server information including network details and uptime
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-3">
                  Response
                </h3>
                <div className="bg-muted p-4 rounded-md overflow-x-auto">
                  <pre className="text-sm font-mono text-foreground">
{`{
  "ipAddress": "192.168.1.100",
  "port": 5000,
  "hostname": "my-computer",
  "networkInterface": "en0",
  "uptime": 3600,
  "startTime": "2024-01-01T12:00:00.000Z"
}`}
                  </pre>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-3">
                  Response Fields
                </h3>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <code className="text-sm font-mono text-primary min-w-[140px]">ipAddress</code>
                    <span className="text-sm text-muted-foreground">Server's local IP address</span>
                  </div>
                  <div className="flex gap-3">
                    <code className="text-sm font-mono text-primary min-w-[140px]">port</code>
                    <span className="text-sm text-muted-foreground">Port number the server is listening on</span>
                  </div>
                  <div className="flex gap-3">
                    <code className="text-sm font-mono text-primary min-w-[140px]">hostname</code>
                    <span className="text-sm text-muted-foreground">Machine hostname</span>
                  </div>
                  <div className="flex gap-3">
                    <code className="text-sm font-mono text-primary min-w-[140px]">networkInterface</code>
                    <span className="text-sm text-muted-foreground">Active network interface name</span>
                  </div>
                  <div className="flex gap-3">
                    <code className="text-sm font-mono text-primary min-w-[140px]">uptime</code>
                    <span className="text-sm text-muted-foreground">Server uptime in seconds</span>
                  </div>
                  <div className="flex gap-3">
                    <code className="text-sm font-mono text-primary min-w-[140px]">startTime</code>
                    <span className="text-sm text-muted-foreground">ISO timestamp when server started</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-8">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-3">
                <Badge variant="secondary" className="font-mono">GET</Badge>
                <code className="text-lg font-mono text-foreground">/api/routes</code>
              </div>
              <p className="text-base text-muted-foreground">
                Returns a list of all available routes on the server
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-3">
                  Response
                </h3>
                <div className="bg-muted p-4 rounded-md overflow-x-auto">
                  <pre className="text-sm font-mono text-foreground">
{`[
  {
    "path": "/",
    "name": "Home",
    "description": "Server dashboard and network information"
  },
  {
    "path": "/about",
    "name": "About",
    "description": "Learn about the local web server"
  },
  {
    "path": "/docs",
    "name": "Documentation",
    "description": "Getting started and usage guides"
  },
  {
    "path": "/api",
    "name": "API Reference",
    "description": "REST API endpoint documentation"
  }
]`}
                  </pre>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-3">
                  Response Fields
                </h3>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <code className="text-sm font-mono text-primary min-w-[140px]">path</code>
                    <span className="text-sm text-muted-foreground">Route URL path</span>
                  </div>
                  <div className="flex gap-3">
                    <code className="text-sm font-mono text-primary min-w-[140px]">name</code>
                    <span className="text-sm text-muted-foreground">Display name for the route</span>
                  </div>
                  <div className="flex gap-3">
                    <code className="text-sm font-mono text-primary min-w-[140px]">description</code>
                    <span className="text-sm text-muted-foreground">Brief description of the route's purpose</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-8 bg-muted/50">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Usage Example
            </h2>
            <div className="bg-background p-4 rounded-md overflow-x-auto border">
              <pre className="text-sm font-mono text-foreground">
{`// Fetch server information
fetch('http://192.168.1.100:5000/api/server-info')
  .then(response => response.json())
  .then(data => {
    console.log('Server IP:', data.ipAddress);
    console.log('Uptime:', data.uptime, 'seconds');
  });

// Fetch available routes
fetch('http://192.168.1.100:5000/api/routes')
  .then(response => response.json())
  .then(routes => {
    routes.forEach(route => {
      console.log(route.name, '-', route.path);
    });
  });`}
              </pre>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
