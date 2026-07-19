import Image from "next/image";
import type { Project } from "@/data/portfolio";
import { GithubButton } from "@/components/GithubButton";
import { PlayStoreButton } from "@/components/PlayStoreButton";
import { WebsiteButton } from "@/components/WebsiteButton";
import { TechPill } from "@/components/TechPill";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  className?: string;
};

/** Slot visual: 48–64px; sizes/quality cobrem retina 2x–3x */
const LOGO_DISPLAY_PX = 64;

export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-2xl p-[1px]",
        "bg-gradient-to-br from-teal-400/25 via-teal-700/15 to-teal-900/30",
        "shadow-[0_10px_36px_-14px_rgba(0,0,0,0.75)]",
        "transition-all duration-300 ease-in-out",
        "hover:-translate-y-1",
        "hover:from-teal-300/45 hover:via-teal-500/25 hover:to-cyan-600/35",
        "hover:shadow-[0_18px_48px_-14px_rgba(20,184,166,0.35),0_0_24px_-8px_rgba(45,212,191,0.25)]",
        className,
      )}
    >
      <div
        className={cn(
          "flex h-full flex-col gap-4 rounded-[15px] p-5 sm:p-6",
          "bg-zinc-950/60 backdrop-blur-md",
          "ring-1 ring-inset ring-teal-500/15",
          "transition-colors duration-300 ease-in-out",
          "group-hover:bg-zinc-950/75 group-hover:ring-teal-400/30",
        )}
      >
        <header className="flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
            <a
              href={project.href}
              className={cn(
                "relative shrink-0 overflow-hidden rounded-xl ring-1 ring-teal-400/20",
                "size-12 sm:size-14 md:size-16",
                "transition-transform duration-300 ease-in-out group-hover:scale-[1.1]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400",
                project.id === "muvuca" && "bg-[#5b2d8e]",
                project.id === "gym-app-system" && "bg-black",
              )}
            >
              <Image
                src={project.imageSrc}
                alt={`Logo de ${project.title}`}
                width={LOGO_DISPLAY_PX * 3}
                height={LOGO_DISPLAY_PX * 3}
                quality={95}
                sizes="(max-width: 640px) 96px, (max-width: 768px) 112px, 128px"
                unoptimized={project.imageSrc.endsWith(".svg")}
                className={cn(
                  "size-full object-cover object-center",
                  project.id === "gym-app-system" && "scale-90 object-contain",
                )}
              />
            </a>

            <a
              href={project.href}
              className="min-w-0 flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
            >
              <h3 className="text-sm font-semibold leading-snug tracking-tight text-zinc-50 transition-colors duration-300 ease-in-out hover:text-teal-200 sm:text-[0.9375rem] md:text-base">
                {project.title}
              </h3>
            </a>
          </div>

          <div className="flex shrink-0 flex-col items-stretch gap-2">
            <GithubButton
              href={project.githubUrl}
              className="w-full justify-center"
            />
            {project.websiteUrl ? (
              <WebsiteButton
                href={project.websiteUrl}
                className="w-full justify-center"
              />
            ) : null}
            {project.playStoreUrl ? (
              <PlayStoreButton
                href={project.playStoreUrl}
                className="w-full justify-center"
              />
            ) : null}
          </div>
        </header>

        <p className="text-sm leading-relaxed text-zinc-400">
          {project.description}
        </p>

        <ul className="mt-auto flex flex-wrap gap-2 pt-2" aria-label="Stacks">
          {project.stacks.map((stack) => (
            <TechPill key={stack} label={stack} />
          ))}
        </ul>
      </div>
    </article>
  );
}
