import { Card } from "@/components/ui/card";
import { ChevronRight } from "lucide-react";
import { Link } from "wouter";

interface RouteCardProps {
  path: string;
  name: string;
  description: string;
}

export function RouteCard({ path, name, description }: RouteCardProps) {
  return (
    <Link href={path}>
      <a className="block">
        <Card
          className="p-6 hover-elevate active-elevate-2 transition-all duration-150 cursor-pointer"
          data-testid={`card-route-${path.replace(/\//g, '-')}`}
        >
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-baseline gap-3 mb-2">
                <h3 className="text-lg font-semibold text-foreground">{name}</h3>
                <code className="text-sm font-mono text-muted-foreground">{path}</code>
              </div>
              <p className="text-base text-muted-foreground">{description}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
          </div>
        </Card>
      </a>
    </Link>
  );
}
