import { Navigation } from "@/components/navigation";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Docs() {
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
              Documentation
            </h1>
            <code className="text-sm font-mono text-muted-foreground">/docs</code>
          </div>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about using Local Web Server
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8">
          <Card className="p-8">
            <h2 className="text-2xl font-semibold text-foreground mb-6">
              Getting Started
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  1. Access the Server
                </h3>
                <p className="text-base text-muted-foreground mb-3">
                  The server is accessible at the IP address and port shown on the homepage. 
                  You can access it from any device on the same network.
                </p>
                <div className="bg-muted p-4 rounded-md">
                  <code className="text-sm font-mono text-foreground">
                    http://[IP_ADDRESS]:5000
                  </code>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  2. View Server Information
                </h3>
                <p className="text-base text-muted-foreground">
                  The homepage displays real-time server information including IP address, 
                  port, hostname, and network interface. Use the copy button to quickly 
                  copy the IP address to your clipboard.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  3. Navigate Routes
                </h3>
                <p className="text-base text-muted-foreground">
                  Browse available routes from the homepage. Click on any route card to 
                  navigate to that page.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-semibold text-foreground mb-6">
              Network Configuration
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-2">
                  Binding Address
                </h3>
                <p className="text-base text-foreground mb-2">
                  The server binds to <code className="font-mono bg-muted px-2 py-1 rounded">0.0.0.0</code> 
                  , making it accessible from all network interfaces.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-2">
                  Default Port
                </h3>
                <p className="text-base text-foreground mb-2">
                  The server runs on port <code className="font-mono bg-muted px-2 py-1 rounded">5000</code> 
                  by default.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-2">
                  Firewall Settings
                </h3>
                <p className="text-base text-foreground">
                  Ensure your firewall allows incoming connections on port 5000 if you're 
                  having trouble accessing the server from other devices.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-semibold text-foreground mb-6">
              Troubleshooting
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Can't access from other devices?
                </h3>
                <ul className="list-disc list-inside text-base text-muted-foreground space-y-2 ml-4">
                  <li>Verify both devices are on the same network</li>
                  <li>Check firewall settings on the server machine</li>
                  <li>Ensure you're using the correct IP address and port</li>
                  <li>Try disabling any VPN connections</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Server not starting?
                </h3>
                <ul className="list-disc list-inside text-base text-muted-foreground space-y-2 ml-4">
                  <li>Check if port 5000 is already in use</li>
                  <li>Verify Node.js is properly installed</li>
                  <li>Review the server logs for error messages</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
