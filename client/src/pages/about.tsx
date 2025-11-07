import { Navigation } from "@/components/navigation";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowLeft, Server, Network, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function About() {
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
              About
            </h1>
            <code className="text-sm font-mono text-muted-foreground">/about</code>
          </div>
          <p className="text-lg text-muted-foreground">
            Learn more about this local web server and its capabilities
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8">
          <Card className="p-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              What is Local Web Server?
            </h2>
            <p className="text-base text-foreground leading-relaxed mb-4">
              Local Web Server is a lightweight, easy-to-use web server designed for serving static 
              files and web pages across your local network. It's perfect for development, testing, 
              or sharing content with devices on the same network.
            </p>
            <p className="text-base text-foreground leading-relaxed">
              Built with modern web technologies, it provides a clean interface to monitor server 
              status, view network information, and navigate through available routes.
            </p>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6">
              <div className="mb-4">
                <Server className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Simple & Fast</h3>
              <p className="text-sm text-muted-foreground">
                Start serving files instantly with minimal configuration
              </p>
            </Card>

            <Card className="p-6">
              <div className="mb-4">
                <Network className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Network Ready</h3>
              <p className="text-sm text-muted-foreground">
                Access from any device on your local network
              </p>
            </Card>

            <Card className="p-6">
              <div className="mb-4">
                <Zap className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Modern Tech</h3>
              <p className="text-sm text-muted-foreground">
                Built with Express.js and React for reliability
              </p>
            </Card>
          </div>

          <Card className="p-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              Technical Details
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-2">
                  Backend
                </h3>
                <p className="text-base font-mono text-foreground">
                  Express.js, Node.js
                </p>
              </div>
              <div>
                <h3 className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-2">
                  Frontend
                </h3>
                <p className="text-base font-mono text-foreground">
                  React, TypeScript, Tailwind CSS
                </p>
              </div>
              <div>
                <h3 className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-2">
                  Network Binding
                </h3>
                <p className="text-base font-mono text-foreground">
                  0.0.0.0:5000 (accessible on local network)
                </p>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
