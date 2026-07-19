import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

function PlayStoreIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
      {...props}
    >
      <path d="M3.609 1.814 13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893 2.302 2.302-10.937 6.333 8.635-8.635zm3.199-1.82 2.406 1.392c.85.492.85 1.251 0 1.742l-2.406 1.392-2.647-2.648 2.647-2.878zM5.864 2.658 16.8 8.99l-2.302 2.303-8.634-8.635z" />
    </svg>
  );
}

type PlayStoreButtonProps = {
  href: string;
  className?: string;
};

export function PlayStoreButton({ href, className }: PlayStoreButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Baixar na Google Play"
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
      <PlayStoreIcon className="size-3.5" />
      <span>Play Store</span>
    </a>
  );
}
