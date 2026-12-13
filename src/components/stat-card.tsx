import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "violet" | "cyan" | "success" | "warning";

const variants: Record<Variant, string> = {
  primary: "bg-gradient-primary",
  violet: "bg-gradient-violet",
  cyan: "bg-gradient-cyan",
  success: "bg-gradient-success",
  warning: "bg-gradient-warning",
};

const variantIconText: Record<Variant, string> = {
  primary: "text-primary-foreground",
  violet: "text-[#ececec]",
  cyan: "text-[#ececec]",
  success: "text-[#ececec]",
  warning: "text-primary-foreground",
};

export function StatCard({
  label,
  value,
  delta,
  icon: Icon,
  variant = "primary",
  index = 0,
}: {
  label: string;
  value: string;
  delta?: number;
  icon: LucideIcon;
  variant?: Variant;
  index?: number;
}) {
  const positive = (delta ?? 0) >= 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.04, 0.16) }}
      className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-card p-4 sm:p-5 min-w-0"
    >
      <div className="flex items-start justify-between gap-3 relative">
        <div className="min-w-0">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
          <div className="mt-2 text-2xl sm:text-3xl font-display font-semibold tracking-tight break-words">
            {value}
          </div>
          {delta !== undefined && (
            <div
              className={cn(
                "mt-2 inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full",
                positive ? "text-success bg-success/10" : "text-destructive bg-destructive/10",
              )}
            >
              {positive ? (
                <ArrowUpRight className="w-3 h-3" />
              ) : (
                <ArrowDownRight className="w-3 h-3" />
              )}
              {Math.abs(delta).toFixed(1)}% vs. last month
            </div>
          )}
        </div>
        <div
          className={cn(
            "w-11 h-11 rounded-xl grid place-items-center shadow-glow",
            variants[variant],
            variantIconText[variant],
          )}
        >
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </motion.div>
  );
}
