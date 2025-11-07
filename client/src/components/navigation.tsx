import { Link, useLocation } from "wouter";
import { Server } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "./status-badge";

interface NavigationProps {
  serverStatus: "online" | "offline" | "error";
}

export function Navigation({ serverStatus }: NavigationProps) {
  const [location] = useLocation();

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/">
            <a className="flex items-center gap-3 hover-elevate px-3 py-2 rounded-md -ml-3" data-testid="link-home">
              <Server className="w-6 h-6 text-primary" />
              <span className="text-xl font-semibold text-foreground">Local Web Server</span>
            </a>
          </Link>

          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-2">
              <Link href="/about">
                <a>
                  <Button
                    variant={location === "/about" ? "secondary" : "ghost"}
                    size="sm"
                    data-testid="link-about"
                    asChild
                  >
                    <span>About</span>
                  </Button>
                </a>
              </Link>
              <Link href="/docs">
                <a>
                  <Button
                    variant={location === "/docs" ? "secondary" : "ghost"}
                    size="sm"
                    data-testid="link-docs"
                    asChild
                  >
                    <span>Docs</span>
                  </Button>
                </a>
              </Link>
              <Link href="/api">
                <a>
                  <Button
                    variant={location === "/api" ? "secondary" : "ghost"}
                    size="sm"
                    data-testid="link-api"
                    asChild
                  >
                    <span>API</span>
                  </Button>
                </a>
              </Link>
            </div>
            <StatusBadge status={serverStatus} />
          </div>
        </div>
      </div>
    </nav>
  );
}
