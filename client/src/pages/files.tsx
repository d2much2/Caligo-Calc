import { Navigation } from "@/components/navigation";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowLeft, Folder, File, Download, ChevronRight, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import type { FileEntry } from "@shared/schema";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getFileIcon(entry: FileEntry) {
  if (entry.type === "directory") {
    return <Folder className="w-5 h-5 text-primary" />;
  }
  
  return <File className="w-5 h-5 text-muted-foreground" />;
}

export default function Files() {
  const [currentPath, setCurrentPath] = useState("");

  const { data, isLoading } = useQuery<{ currentPath: string; entries: FileEntry[] }>({
    queryKey: [`/api/files?path=${encodeURIComponent(currentPath)}`],
  });

  const pathSegments = currentPath ? currentPath.split('/').filter(Boolean) : [];

  const handleNavigate = (path: string) => {
    setCurrentPath(path);
  };

  const handleDownload = (filePath: string, fileName: string) => {
    const url = `/serve/${filePath}`;
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation serverStatus="online" />

      <main className="container mx-auto px-6 py-12 max-w-4xl">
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
          <div className="flex items-baseline gap-3 mb-4">
            <h1 className="text-4xl font-semibold text-foreground" data-testid="text-page-title">
              File Browser
            </h1>
            <code className="text-sm font-mono text-muted-foreground">/files</code>
          </div>
          <p className="text-lg text-muted-foreground">
            Browse and download files from the server
          </p>
        </div>

        {/* Breadcrumb Navigation */}
        <Card className="p-4 mb-6">
          <div className="flex items-center gap-2 flex-wrap">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleNavigate("")}
              className="gap-2"
              data-testid="breadcrumb-root"
            >
              <Home className="w-4 h-4" />
              Root
            </Button>
            {pathSegments.map((segment, index) => {
              const segmentPath = pathSegments.slice(0, index + 1).join('/');
              return (
                <div key={index} className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleNavigate(segmentPath)}
                    className="font-mono"
                    data-testid={`breadcrumb-${segment}`}
                  >
                    {segment}
                  </Button>
                </div>
              );
            })}
          </div>
        </Card>

        {/* File List */}
        {isLoading ? (
          <Card className="p-12">
            <div className="flex items-center justify-center gap-3">
              <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
              <p className="text-muted-foreground">Loading files...</p>
            </div>
          </Card>
        ) : data && data.entries.length > 0 ? (
          <div className="space-y-2">
            {data.entries.map((entry) => (
              <Card
                key={entry.path}
                className="p-4 hover-elevate active-elevate-2 transition-all duration-150"
                data-testid={`file-entry-${entry.name}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    {getFileIcon(entry)}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <p className="text-base font-medium text-foreground truncate">
                          {entry.name}
                        </p>
                        {entry.extension && (
                          <Badge variant="secondary" className="text-xs font-mono">
                            {entry.extension}
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        {entry.size !== undefined && (
                          <span className="font-mono">{formatFileSize(entry.size)}</span>
                        )}
                        {entry.modified && (
                          <span>{formatDate(entry.modified)}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {entry.type === "directory" ? (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleNavigate(entry.path)}
                        data-testid={`button-open-${entry.name}`}
                      >
                        Open
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDownload(entry.path, entry.name)}
                        data-testid={`button-download-${entry.name}`}
                      >
                        <Download className="w-4 h-4 mr-1" />
                        Download
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-12">
            <div className="text-center">
              <Folder className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Directory is Empty
              </h3>
              <p className="text-muted-foreground">
                No files or folders found in this directory
              </p>
            </div>
          </Card>
        )}
      </main>
    </div>
  );
}
