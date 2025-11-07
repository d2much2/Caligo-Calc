import { Badge } from "@/components/ui/badge";

interface StatusBadgeProps {
  status: "online" | "offline" | "error";
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const statusConfig = {
    online: {
      label: "Server Running",
      dotColor: "bg-status-online",
    },
    offline: {
      label: "Server Offline",
      dotColor: "bg-status-offline",
    },
    error: {
      label: "Server Error",
      dotColor: "bg-status-busy",
    },
  };

  const config = statusConfig[status];

  return (
    <Badge
      variant="secondary"
      className="px-4 py-2 rounded-full text-sm font-medium"
      data-testid="badge-server-status"
    >
      <span className={`w-2 h-2 rounded-full ${config.dotColor} mr-2`} />
      {config.label}
    </Badge>
  );
}
