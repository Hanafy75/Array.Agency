import { ArrowUpRight } from "lucide-react";

/** Props for the circular arrow badge component. */
export interface ArrowProps {
  className?: string;
}

/** Circular diagonal arrow badge used inside buttons and interactive cards. */
export function Arrow({ className = "" }: ArrowProps) {
  return (
    <span
      className={`grid size-7 shrink-0 place-items-center rounded-full transition-transform group-hover:rotate-45 rtl:group-hover:-rotate-45 ${className}`}
    >
      <ArrowUpRight className="size-3.5 rtl:-scale-x-100" strokeWidth={2} />
    </span>
  );
}
