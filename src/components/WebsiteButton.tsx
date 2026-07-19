import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

function ExternalLinkIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
      {...props}
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

type WebsiteButtonProps = {
  href: string;
  className?: string;
};

export function WebsiteButton({ href, className }: WebsiteButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Acessar website"
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-teal-500/40 bg-teal-950/50 px-2.5 py-1.5",
        "text-[11px] font-medium tracking-wide text-teal-100",
        "transition-all duration-200 ease-in-out",
        "hover:border-teal-300/70 hover:bg-teal-900/60 hover:text-teal-50",
        "hover:shadow-[0_0_16px_-4px_rgba(45,212,191,0.45)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#101010]",
        className,
      )}
    >
      <ExternalLinkIcon className="size-3.5" />
      <span>Website</span>
    </a>
  );
}
