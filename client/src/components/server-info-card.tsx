import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface ServerInfoCardProps {
  label: string;
  value: string;
  allowCopy?: boolean;
  testId?: string;
}

export function ServerInfoCard({ label, value, allowCopy = false, testId }: ServerInfoCardProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast({
        title: "Copied to clipboard",
        description: `${label} has been copied.`,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast({
        title: "Failed to copy",
        description: "Could not copy to clipboard.",
        variant: "destructive",
      });
    }
  };

  return (
    <Card className="p-6 hover-elevate transition-all duration-150" data-testid={testId}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-2">
            {label}
          </p>
          <p className="text-lg font-mono text-foreground break-all" data-testid={`text-${testId}-value`}>
            {value}
          </p>
        </div>
        {allowCopy && (
          <Button
            size="icon"
            variant="ghost"
            onClick={handleCopy}
            className="shrink-0"
            data-testid={`button-copy-${testId}`}
            aria-label={`Copy ${label}`}
          >
            {copied ? (
              <Check className="w-4 h-4 text-status-online" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </Button>
        )}
      </div>
    </Card>
  );
}
