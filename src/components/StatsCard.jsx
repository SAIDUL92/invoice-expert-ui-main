import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function StatsCard({ title, value, icon: Icon, trend, variant = "default" }) {
  const variants = {
    default: "border-l-4 border-l-primary",
    success: "border-l-4 border-l-success",
    warning: "border-l-4 border-l-warning",
    destructive: "border-l-4 border-l-destructive",
  };

  return (
    <Card className={cn("transition-all hover:shadow-lg", variants[variant])}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold tracking-tight">{value}</p>
            {trend && (
              <p className={cn(
                "text-xs font-medium",
                trend.direction === "up" ? "text-success" : "text-destructive"
              )}>
                {trend.direction === "up" ? "↑" : "↓"} {trend.value}
              </p>
            )}
          </div>
          {Icon && (
            <div className={cn(
              "rounded-full p-3",
              variant === "success" && "bg-success/10",
              variant === "warning" && "bg-warning/10",
              variant === "destructive" && "bg-destructive/10",
              variant === "default" && "bg-primary/10"
            )}>
              <Icon className={cn(
                "h-5 w-5",
                variant === "success" && "text-success",
                variant === "warning" && "text-warning",
                variant === "destructive" && "text-destructive",
                variant === "default" && "text-primary"
              )} />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
