import { BackgroundSphere } from "@/components/BackgroundSphere";
import { ProfileSection } from "@/components/ProfileSection";
import { ProjectGrid } from "@/components/ProjectGrid";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#101010]">
      <BackgroundSphere />

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-start gap-12 px-6 sm:px-8 lg:flex-row lg:gap-16 lg:px-10 xl:gap-20">
        <ProfileSection className="w-full shrink-0 lg:w-[30%] lg:max-w-[20rem]" />
        <ProjectGrid />
      </main>
    </div>
  );
}
