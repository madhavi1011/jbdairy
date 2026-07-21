import type { LucideIcon } from "lucide-react";

export function StatCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string | number;
  icon: LucideIcon;
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-bg-card p-5 shadow-[0_10px_30px_-15px_rgba(134,92,0,0.15)]">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-primary/20">
        <Icon className="h-5 w-5 text-accent-secondary" strokeWidth={2} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-semibold uppercase tracking-widest text-text-secondary">{label}</p>
        <p className="mt-0.5 truncate font-heading text-2xl font-semibold text-text-primary">{value}</p>
      </div>
    </div>
  );
}
