import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  title: string;
  value: number;
  prefix?: string;
  suffix?: string;
  change?: number;
  className?: string;
}

export function StatCard({
  title,
  value,
  prefix = "",
  suffix = "",
  change,
  className,
}: StatCardProps) {
  const isPositive = (change ?? 0) >= 0;

  return (
    <div
      className={cn(
        "rounded-xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm p-5 flex flex-col gap-3",
        "hover:border-zinc-700 transition-colors",
        className
      )}
    >
      <p className="text-xs font-medium text-zinc-400 uppercase tracking-wide">{title}</p>

      <div className="flex items-end justify-between">
        <div className="text-3xl font-bold tracking-tight text-white">
          {prefix}
          {value.toLocaleString("es-MX")}
          {suffix}
        </div>

        {change !== undefined && (
          <div
            className={cn(
              "flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full",
              isPositive
                ? "bg-emerald-500/10 text-emerald-400"
                : "bg-red-500/10 text-red-400"
            )}
          >
            {isPositive ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            {Math.abs(change).toFixed(1)}%
          </div>
        )}
      </div>
    </div>
  );
}