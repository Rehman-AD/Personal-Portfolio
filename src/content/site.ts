// Everything personal lives here. Replace the placeholder values with your own.

export const site = {
  name: "Rehman",
  // Used in the browser tab, search results and link previews.
  title: "DevOps Engineer & AI/ML Automation Expert",
  headline: "DevOps engineer automating the cloud, CI/CD and AI/ML workflows.",
  intro:
    "I build reliable infrastructure on AWS, Azure and GCP, automate delivery pipelines, and put AI/ML to work so teams ship faster with less manual effort.",
  location: "Based in Pakistan · working remotely",
  timeZone: "Asia/Karachi",
  available: true,
  email: "hello@yourdomain.dev", // TODO: your real email
  replyTime: "2 days",
  url: "https://rehman-portfolio-snowy.vercel.app", // change if you add a custom domain
  links: {
    linkedin: "https://www.linkedin.com/in/rehman-ahmad-dar",
    github: "https://github.com/Rehman-AD",
    medium: "https://medium.com/@rehmand110",
    x: "https://x.com/rehmand94708077",
  },
  // Medium username without "@" — the Writing section pulls your latest articles from it automatically.
  mediumUser: "rehmand110",
};

export const about = {
  lead:
    "I care about the details people feel but rarely notice: the page that loads instantly, the animation that explains instead of decorates, and code that the next engineer is glad to inherit.",
  body:
    "Outside work I head for the mountains. Long hikes taught me the same thing good engineering does: plan the route, travel light and keep the team together.",
  facts: [
    { title: "Frontend", text: "Next.js, React, TypeScript, GSAP, Three.js" },
    { title: "Backend & cloud", text: "Node.js, Python, APIs, AWS, Azure, GCP, VoIP" },
    { title: "AI / ML", text: "LLM apps, RAG pipelines, model integration" },
  ],
};

// The scrolling strip under the hero.
export const skills = [
  "Next.js", "TypeScript", "React", "Node.js", "Python",
  "AI / ML", "LLMs & RAG", "AWS", "Azure", "GCP", "VoIP",
  "PostgreSQL", "Docker", "GSAP",
];

export const jobs = [
  { years: "2024 — now", role: "Senior Software Engineer", org: "Product studio", text: "Lead the frontend of client products from first prototype to launch; set up the design system and performance budgets." },
  { years: "2022 — 2024", role: "Full-Stack Developer", org: "SaaS startup", text: "Built billing, onboarding and admin features across a Next.js and Node.js stack." },
  { years: "2020 — 2022", role: "Frontend Developer", org: "Digital agency", text: "Shipped marketing sites and web apps with React, with a focus on animation and accessibility." },
];
