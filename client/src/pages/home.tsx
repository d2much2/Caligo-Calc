import { useQuery } from "@tanstack/react-query";
import { ServerInfoCard } from "@/components/server-info-card";
import { RouteCard } from "@/components/route-card";
import { Navigation } from "@/components/navigation";
import type { ServerInfo, Route } from "@shared/schema";
import { Loader2 } from "lucide-react";

export default function Home() {
  const { data: serverInfo, isLoading: serverLoading } = useQuery<ServerInfo>({
    queryKey: ["/api/server-info"],
  });

  const { data: routes, isLoading: routesLoading } = useQuery<Route[]>({
    queryKey: ["/api/routes"],
  });

  const formatUptime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);

    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`;
    } else if (minutes > 0) {
      return `${minutes}m ${secs}s`;
    } else {
      return `${secs}s`;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation serverStatus={serverInfo ? "online" : "offline"} />

      <main className="container mx-auto px-6 py-12 max-w-4xl">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-semibold text-foreground mb-4" data-testid="text-page-title">
            Local Web Server
          </h1>
          {serverLoading ? (
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <Loader2 className="w-4 h-4 animate-spin" />
              <p className="text-base">Loading server information...</p>
            </div>
          ) : serverInfo ? (
            <div className="space-y-2">
              <p className="text-base text-muted-foreground" data-testid="text-server-uptime">
                Uptime: {formatUptime(serverInfo.uptime)}
              </p>
              <p className="text-sm text-muted-foreground" data-testid="text-server-start-time">
                Started: {formatDate(serverInfo.startTime)}
              </p>
            </div>
          ) : (
            <p className="text-base text-muted-foreground">Server information unavailable</p>
          )}
        </div>

        {/* Server Information Panel */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-foreground mb-8" data-testid="text-section-server-info">
            Server Information
          </h2>

          {serverLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-28 bg-card border border-card-border rounded-md animate-pulse"
                />
              ))}
            </div>
          ) : serverInfo ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ServerInfoCard
                label="IP Address"
                value={serverInfo.ipAddress}
                allowCopy
                testId="ip-address"
              />
              <ServerInfoCard
                label="Port"
                value={serverInfo.port.toString()}
                testId="port"
              />
              <ServerInfoCard
                label="Hostname"
                value={serverInfo.hostname}
                testId="hostname"
              />
              <ServerInfoCard
                label="Network Interface"
                value={serverInfo.networkInterface}
                testId="network-interface"
              />
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Failed to load server information</p>
            </div>
          )}
        </section>

        {/* Available Routes Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-foreground mb-8" data-testid="text-section-routes">
            Available Routes
          </h2>

          {routesLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-24 bg-card border border-card-border rounded-md animate-pulse"
                />
              ))}
            </div>
          ) : routes && routes.length > 0 ? (
            <div className="space-y-4">
              {routes.map((route) => (
                <RouteCard
                  key={route.path}
                  path={route.path}
                  name={route.name}
                  description={route.description}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No routes available</p>
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="pt-12 border-t text-center">
          <p className="text-sm text-muted-foreground" data-testid="text-footer">
            Local Web Server &copy; {new Date().getFullYear()} • Serving content across your network
          </p>
        </footer>
      </main>
    </div>
  );
}
