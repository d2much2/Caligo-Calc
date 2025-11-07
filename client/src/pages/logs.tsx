import { Navigation } from "@/components/navigation";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import type { RequestLog } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";
import { queryClient } from "@/lib/queryClient";

function getStatusColor(statusCode: number): "default" | "secondary" | "destructive" {
  if (statusCode >= 200 && statusCode < 300) return "secondary";
  if (statusCode >= 400) return "destructive";
  return "default";
}

function getMethodColor(method: string): "default" | "secondary" {
  if (method === "GET") return "secondary";
  if (method === "POST") return "default";
  return "default";
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export default function Logs() {
  const { data: logs, isLoading } = useQuery<RequestLog[]>({
    queryKey: ["/api/logs"],
    refetchInterval: 2000, // Auto-refresh every 2 seconds
  });

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: ["/api/logs"] });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation serverStatus="online" />

      <main className="container mx-auto px-6 py-12 max-w-6xl">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link href="/">
            <a>
              <Button variant="ghost" size="sm" className="gap-2" data-testid="button-back-home">
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Button>
            </a>
          </Link>
        </div>

        {/* Page Header */}
        <div className="mb-12">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-baseline gap-3 mb-4">
                <h1 className="text-4xl font-semibold text-foreground" data-testid="text-page-title">
                  Request Logs
                </h1>
                <code className="text-sm font-mono text-muted-foreground">/logs</code>
              </div>
              <p className="text-lg text-muted-foreground">
                Real-time HTTP access logs and request monitoring
              </p>
            </div>
            <Button
              onClick={handleRefresh}
              variant="outline"
              size="sm"
              className="gap-2"
              data-testid="button-refresh-logs"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Stats */}
        {logs && logs.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="p-6">
              <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-2">
                Total Requests
              </p>
              <p className="text-3xl font-semibold text-foreground">{logs.length}</p>
            </Card>
            <Card className="p-6">
              <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-2">
                Success Rate
              </p>
              <p className="text-3xl font-semibold text-foreground">
                {Math.round((logs.filter(l => l.statusCode >= 200 && l.statusCode < 300).length / logs.length) * 100)}%
              </p>
            </Card>
            <Card className="p-6">
              <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-2">
                Avg Response Time
              </p>
              <p className="text-3xl font-semibold text-foreground">
                {Math.round(logs.reduce((acc, l) => acc + l.duration, 0) / logs.length)}ms
              </p>
            </Card>
          </div>
        )}

        {/* Logs Table */}
        {isLoading ? (
          <Card className="p-12">
            <div className="flex items-center justify-center gap-3">
              <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
              <p className="text-muted-foreground">Loading logs...</p>
            </div>
          </Card>
        ) : logs && logs.length > 0 ? (
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/50 border-b">
                  <tr>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Time</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Method</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Path</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Duration</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">IP</th>
                  </tr>
                </thead>
                <tbody>
                  {logs.map((log, index) => (
                    <tr
                      key={log.id}
                      className="border-b last:border-b-0 hover-elevate transition-all duration-150"
                      data-testid={`log-entry-${index}`}
                    >
                      <td className="p-4 text-sm text-muted-foreground whitespace-nowrap">
                        {formatDate(log.timestamp)}
                      </td>
                      <td className="p-4">
                        <Badge variant={getMethodColor(log.method)} className="font-mono">
                          {log.method}
                        </Badge>
                      </td>
                      <td className="p-4 text-sm font-mono text-foreground">
                        {log.path}
                      </td>
                      <td className="p-4">
                        <Badge variant={getStatusColor(log.statusCode)} className="font-mono">
                          {log.statusCode}
                        </Badge>
                      </td>
                      <td className="p-4 text-sm font-mono text-muted-foreground">
                        {log.duration}ms
                      </td>
                      <td className="p-4 text-sm font-mono text-muted-foreground">
                        {log.ipAddress || 'N/A'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        ) : (
          <Card className="p-12">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-foreground mb-2">
                No Logs Yet
              </h3>
              <p className="text-muted-foreground">
                HTTP request logs will appear here as requests are made to the server
              </p>
            </div>
          </Card>
        )}

        <div className="mt-6 text-center text-sm text-muted-foreground">
          <p>Auto-refreshing every 2 seconds • Showing last 100 requests</p>
        </div>
      </main>
    </div>
  );
}
