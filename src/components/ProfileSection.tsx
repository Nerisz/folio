import Image from "next/image";
import { profile, socialLinks, ctaLinks } from "@/data/portfolio";
import { CtaButtons, SocialLinks } from "@/components/SocialLinks";
import { cn } from "@/lib/utils";

type ProfileSectionProps = {
  className?: string;
};

export function ProfileSection({ className }: ProfileSectionProps) {
  return (
    <aside
      className={cn(
        "sticky top-8 flex flex-col items-center gap-6 pt-8 text-center animate-fade-up md:top-24 md:pt-24",
        className,
      )}
    >
      <div className="relative mx-auto size-48 overflow-hidden rounded-full border-4 border-teal-400/45 shadow-[0_0_0_1px_rgba(45,212,191,0.25),0_12px_32px_-8px_rgba(20,184,166,0.45)] sm:size-56">
        <Image
          src={profile.avatarSrc}
          alt={profile.avatarAlt}
          fill
          sizes="224px"
          className="object-cover"
          priority
        />
      </div>

      <div className="flex flex-col items-center gap-1">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-50 sm:text-[1.75rem]">
          {profile.name}
        </h1>

        <p className="text-sm font-medium text-zinc-400">{profile.role}</p>

        <p className="mt-1 max-w-[16.5rem] text-[0.9375rem] leading-relaxed text-zinc-400">
          {profile.tagline}
        </p>
      </div>

      <div className="w-full">
        <SocialLinks links={socialLinks} />
      </div>

      <CtaButtons links={ctaLinks} />
    </aside>
  );
}
