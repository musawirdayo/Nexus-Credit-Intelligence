import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: { value: number; label: string };
  variant?: "default" | "positive" | "negative" | "critical" | "info";
  onClick?: () => void;
}

const iconBg: Record<string, string> = {
  default: "bg-muted text-muted-foreground",
  positive: "bg-[hsl(152,55%,41%)]/10 text-[hsl(152,55%,41%)]",
  negative: "bg-destructive/10 text-destructive",
  critical: "bg-[hsl(33,100%,47%)]/10 text-[hsl(33,100%,47%)]",
  info: "bg-primary/10 text-primary",
};

export function MetricCard({ title, value, subtitle, icon: Icon, trend, variant = "default", onClick }: MetricCardProps) {
  return (
    <div className={`fiori-tile p-5 ${onClick ? "cursor-pointer" : ""}`} onClick={onClick}>
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold tracking-tight">{value}</p>
          {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
          {trend && (
            <p className={`text-xs font-medium flex items-center gap-1 ${trend.value >= 0 ? "text-[hsl(152,55%,41%)]" : "text-destructive"}`}>
              <span>{trend.value >= 0 ? "▲" : "▼"}</span>
              {Math.abs(trend.value)}% {trend.label}
            </p>
          )}
        </div>
        <div className={`p-2 rounded-lg ${iconBg[variant]}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
