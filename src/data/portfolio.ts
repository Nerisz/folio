export type SocialLink = {
  label: string;
  href: string;
  icon: "instagram" | "linkedin" | "github";
};

export type CtaLink = {
  label: string;
  href: string;
  emoji: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  href: string;
  githubUrl: string;
  playStoreUrl?: string;
  websiteUrl?: string;
  imageSrc: string;
  stacks: string[];
};

export const profile = {
  name: "Guilherme Neris",
  role: "Desenvolvedor Mobile & Full-stack",
  tagline: "Eu crio produtos e jogos para celular",
  avatarSrc: "/profile.png",
  avatarAlt: "Foto de perfil de Guilherme Neris",
};

export const socialLinks: SocialLink[] = [
  { label: "Instagram", href: "https://www.instagram.com/nerisz7/", icon: "instagram" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/guiatneris/", icon: "linkedin" },
  { label: "GitHub", href: "https://github.com/Nerisz", icon: "github" },
];

export const ctaLinks: CtaLink[] = [
  {
    label: "Enviar mensagem",
    href: "https://wa.me/5513996650092?text=Olá!%20Vi%20seu%20portfólio...",
    emoji: "💬",
  },
];

export const projects: Project[] = [
  {
    id: "muvuca",
    title: "Muvuca! Party Game",
    description:
      "Plataforma social mobile para criadores de eventos e party games.",
    href: "#",
    githubUrl: "https://github.com/Nerisz/Muvuca",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.poggostudios.muvuca",
    imageSrc: "/projects/muvuca.png",
    stacks: ["React Native", "Expo", "Supabase", "TypeScript"],
  },
  {
    id: "gym-app-system",
    title: "Gym App System",
    description:
      "Sistema full-stack de gestão para academias, planos e alunos.",
    href: "#",
    githubUrl: "https://github.com/poggostudios/gym-app-system",
    imageSrc: "/projects/gym-management.png",
    stacks: ["React", "Node.js", "Tailwind CSS", "PostgreSQL"],
  },
  {
    id: "poggostudios",
    title: "Poggo Studios",
    description:
      "Site e vitrine oficial do estúdio de produtos mobile & games.",
    href: "https://poggostudios.vercel.app/",
    githubUrl: "https://github.com/Nerisz/poggostudios",
    websiteUrl: "https://poggostudios.vercel.app/",
    imageSrc: "/projects/poggo.png",
    stacks: ["Next.js", "Tailwind", "TypeScript"],
  },
  {
    id: "folio",
    title: "Folio",
    description:
      "Este exato portfólio! Layout assimétrico e foco em conversão.",
    href: "#",
    githubUrl: "https://github.com/Nerisz/folio",
    imageSrc: "/projects/folio.svg",
    stacks: ["Next.js", "Tailwind", "TypeScript", "Impeccable"],
  },
];
