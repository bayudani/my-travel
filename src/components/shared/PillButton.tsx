import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";

type PillButtonProps = {
  to: string;
  children: React.ReactNode;
  variant?: "navy" | "gold" | "outline";
  className?: string;
};

export function PillButton({ to, children, variant = "navy", className }: PillButtonProps) {
  const base = "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm transition-all duration-300";
  const variants = {
    navy: "bg-navy text-cream hover:bg-navy/90",
    gold: "bg-gold text-navy hover:bg-gold/90",
    outline: "border border-navy/20 text-navy hover:bg-navy/5",
  };
  return (
    <Link to={to} className={cn(base, variants[variant], className)}>
      {children}
    </Link>
  );
}
