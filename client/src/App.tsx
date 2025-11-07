import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useLiveReload } from "@/hooks/use-live-reload";
import Home from "@/pages/home";
import About from "@/pages/about";
import Docs from "@/pages/docs";
import ApiReference from "@/pages/api-reference";
import Config from "@/pages/config";
import Files from "@/pages/files";
import Logs from "@/pages/logs";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/docs" component={Docs} />
      <Route path="/api" component={ApiReference} />
      <Route path="/config" component={Config} />
      <Route path="/files" component={Files} />
      <Route path="/logs" component={Logs} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  // Enable live reload
  useLiveReload();

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
