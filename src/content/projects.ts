// Case studies. Each entry gets a card in "Selected work" and its own page at /work/<slug>.
// These are placeholders until the real case studies arrive.

export type Project = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  color: string; // card / case-study colour — a palette variable, e.g. "var(--palette-cobalt)" (see content/theme.ts)
  year: string;
  role: string;
  links?: { live?: string; repo?: string };
  // Optional screenshots in /public/images/projects/
  cover?: string;
  sections: { heading: string; body: string }[];
  results?: { value: string; label: string }[];
};

export const projects: Project[] = [
  {
    slug: "atlas-dashboard",
    title: "Atlas Dashboard",
    summary: "Real-time analytics workspace with role-based access, live charts and exportable reports.",
    tags: ["Next.js", "PostgreSQL", "WebSockets"],
    color: "var(--palette-cobalt)",
    year: "2025",
    role: "Lead frontend engineer",
    sections: [
      { heading: "The problem", body: "Placeholder: describe the situation and who it hurt." },
      { heading: "What I built", body: "Placeholder: the approach, key decisions and trade-offs." },
      { heading: "How it turned out", body: "Placeholder: outcomes, what you learned, what you'd do next." },
    ],
  },
  {
    slug: "trailhead",
    title: "Trailhead",
    summary: "Route-planning app for hikers with offline maps, elevation profiles and group trip sharing.",
    tags: ["React Native", "Mapbox", "Node.js"],
    color: "var(--palette-ok)",
    year: "2024",
    role: "Full-stack developer",
    sections: [
      { heading: "The problem", body: "Placeholder." },
      { heading: "What I built", body: "Placeholder." },
      { heading: "How it turned out", body: "Placeholder." },
    ],
  },
  {
    slug: "ledgerly",
    title: "Ledgerly",
    summary: "Invoicing and expense tool for freelancers with recurring billing and PDF exports.",
    tags: ["TypeScript", "Stripe", "Prisma"],
    color: "var(--palette-coral)",
    year: "2023",
    role: "Full-stack developer",
    sections: [
      { heading: "The problem", body: "Placeholder." },
      { heading: "What I built", body: "Placeholder." },
      { heading: "How it turned out", body: "Placeholder." },
    ],
  },
  {
    slug: "glacier-ui",
    title: "Glacier UI",
    summary: "An open-source component library with motion presets and accessible defaults.",
    tags: ["React", "GSAP", "Storybook"],
    color: "var(--palette-steel)",
    year: "2023",
    role: "Creator",
    sections: [
      { heading: "The problem", body: "Placeholder." },
      { heading: "What I built", body: "Placeholder." },
      { heading: "How it turned out", body: "Placeholder." },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
