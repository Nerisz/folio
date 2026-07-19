import { cn } from "@/lib/utils";

type StackTone = {
  text: string;
  border: string;
  background: string;
};

/** Frameworks / cores — azul-teal mais claro */
const CORE_TONE: StackTone = {
  text: "text-teal-50",
  border: "border-teal-300/50",
  background: "bg-gradient-to-br from-teal-400/35 to-cyan-600/25",
};

/** Ferramentas / utilitários — azul-marinho teal mais profundo */
const TOOL_TONE: StackTone = {
  text: "text-teal-100",
  border: "border-teal-600/45",
  background: "bg-gradient-to-br from-teal-800/45 to-slate-900/40",
};

const STACK_TONES: Record<string, StackTone> = {
  "React Native": CORE_TONE,
  React: CORE_TONE,
  "Next.js": CORE_TONE,
  "Node.js": CORE_TONE,
  Expo: TOOL_TONE,
  Supabase: CORE_TONE,
  TypeScript: TOOL_TONE,
  "Tailwind CSS": TOOL_TONE,
  Tailwind: TOOL_TONE,
  PostgreSQL: TOOL_TONE,
  "Framer Motion": TOOL_TONE,
  Speckit: TOOL_TONE,
  "Cursor AI": TOOL_TONE,
  Impeccable: TOOL_TONE,
};

type TechPillProps = {
  label: string;
  className?: string;
};

export function TechPill({ label, className }: TechPillProps) {
  const tone = STACK_TONES[label] ?? TOOL_TONE;

  return (
    <li
      className={cn(
        "rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]",
        "whitespace-nowrap",
        tone.background,
        tone.border,
        tone.text,
        className,
      )}
    >
      {label}
    </li>
  );
}
