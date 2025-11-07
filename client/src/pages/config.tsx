import { Navigation } from "@/components/navigation";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowLeft, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuery, useMutation } from "@tanstack/react-query";
import type { ServerConfig } from "@shared/schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { serverConfigSchema } from "@shared/schema";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Loader2 } from "lucide-react";

export default function Config() {
  const { toast } = useToast();
  
  const { data: config, isLoading } = useQuery<ServerConfig>({
    queryKey: ["/api/config"],
  });

  const form = useForm<ServerConfig>({
    resolver: zodResolver(serverConfigSchema),
    values: config || {
      port: 5000,
      serveDirectory: "",
      enableLiveReload: true,
    },
  });

  const updateConfigMutation = useMutation({
    mutationFn: async (data: ServerConfig) => {
      return await apiRequest("POST", "/api/config", data);
    },
    onSuccess: (response: any) => {
      queryClient.invalidateQueries({ queryKey: ["/api/config"] });
      
      if (response.requiresRestart) {
        toast({
          title: "Configuration saved",
          description: "Port change saved. Please restart the server for changes to take effect.",
          variant: "default",
        });
      } else {
        toast({
          title: "Configuration saved",
          description: response.message || "Server configuration has been updated successfully.",
        });
      }
    },
    onError: () => {
      toast({
        title: "Failed to save",
        description: "Could not update server configuration.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ServerConfig) => {
    updateConfigMutation.mutate(data);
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
              Configuration
            </h1>
            <code className="text-sm font-mono text-muted-foreground">/config</code>
          </div>
          <p className="text-lg text-muted-foreground">
            Manage server settings and preferences
          </p>
        </div>

        {/* Content */}
        {isLoading ? (
          <Card className="p-8">
            <div className="flex items-center justify-center gap-3">
              <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
              <p className="text-muted-foreground">Loading configuration...</p>
            </div>
          </Card>
        ) : (
          <Card className="p-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                  control={form.control}
                  name="port"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Port</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="5000"
                          {...field}
                          onChange={(e) => field.onChange(parseInt(e.target.value))}
                          data-testid="input-port"
                        />
                      </FormControl>
                      <FormDescription>
                        Port number for the server (1-65535). Restart required.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="serveDirectory"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Serve Directory</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="/path/to/files"
                          {...field}
                          className="font-mono"
                          data-testid="input-directory"
                        />
                      </FormControl>
                      <FormDescription>
                        Absolute path to the directory containing files to serve
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="enableLiveReload"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-md border p-4">
                      <div className="space-y-0.5">
                        <FormLabel className="text-base">Live Reload</FormLabel>
                        <FormDescription>
                          Automatically reload browser when files change
                        </FormDescription>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          data-testid="switch-live-reload"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <div className="flex gap-4">
                  <Button
                    type="submit"
                    disabled={updateConfigMutation.isPending}
                    data-testid="button-save-config"
                  >
                    {updateConfigMutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4 mr-2" />
                        Save Configuration
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </Card>
        )}

        <Card className="p-6 mt-8 bg-muted/50">
          <h3 className="text-lg font-semibold text-foreground mb-3">
            Important Notes
          </h3>
          <ul className="list-disc list-inside text-base text-muted-foreground space-y-2 ml-4">
            <li><strong>Port changes require manual server restart</strong> to take effect</li>
            <li>The serve directory will be created if it doesn't exist</li>
            <li>Directory changes apply immediately for new file operations</li>
            <li>Live reload uses WebSockets to communicate with the browser</li>
            <li>Configuration is saved to server-config.json in the project root</li>
          </ul>
        </Card>
      </main>
    </div>
  );
}
