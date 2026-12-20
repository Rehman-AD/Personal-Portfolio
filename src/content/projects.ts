// Case studies. Each entry gets a card in "Selected work" and its own page at /work/<slug>.
// Written from each project's own repository, docs and articles — no invented numbers.
// Only figures that appear in the repo (or that the owner has confirmed) belong in `results`.

// fit: "cover" fills the frame (full screenshots); "contain" shows the whole image (transparent device mockups)
export type Shot = { src: string; alt: string; caption?: string; fit?: "cover" | "contain" };

export type Project = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  color: string; // card / case-study colour — a palette variable, e.g. "var(--palette-cobalt)" (see content/theme.ts)
  year: string;
  role: string;
  platform?: string; // e.g. "Web app", "Mobile app", "Voice agent"
  links?: { live?: string; repo?: string; article?: string };
  // Images live in /public/images/projects/<slug>/
  cover?: Shot; // shown on the card and at the top of the case study
  gallery?: Shot[]; // screenshots / mockups further down the case study
  highlights?: string[]; // short feature bullets
  stack?: { group: string; items: string[] }[];
  sections: { heading: string; body: string }[];
  results?: { value: string; label: string }[]; // only real, verifiable numbers
};

export const projects: Project[] = [
  {
    slug: "rang-rail",
    title: "Rang Rail",
    summary:
      "A made-to-order clothing store where shoppers design hoodies, tees and trousers on a live 3D model, then order them for delivery across Pakistan.",
    tags: ["Next.js", "Medusa", "Three.js", "Blender", "PostgreSQL"],
    color: "var(--palette-coral)",
    year: "2026",
    role: "Solo build: product, design and code",
    platform: "Web app · E-commerce",
    links: { article: "https://medium.com/@rehmand110/rang-rail-c3db4879fb18" },
    cover: { src: "/images/projects/rang-rail/cover.webp", alt: "Rang Rail: design it in 3D, wear it for real. Three custom garments on a rail." },
    highlights: [
      "Live 3D configurator: colour every part of a garment and add a print to each zone, with the price updating as you go",
      "Home page built around a real rail of 3D garments: hover to turn one, click to take it off the rail",
      "Admin 3D editor so staff can add a new 3D product, its colours and print zones without writing code",
      "Blender runs on the server and renders studio product photos automatically when a product is saved",
      "Staff roles, a sales dashboard in Pakistan time and printable job sheets for every custom order",
      "Each garment model ships at about half a megabyte (glTF with meshopt and WebP compression)",
    ],
    sections: [
      {
        heading: "The idea",
        body:
          "Buying custom clothing online usually means guessing from a flat mock-up. Rang Rail lets shoppers pick a piece off a rail, colour the body, trim and cords separately, place prints on the chest, back, arms or thigh, and see exactly what will be made before ordering. Orders are paid cash on delivery, the way most people in Pakistan prefer to shop.",
      },
      {
        heading: "What I built",
        body:
          "A Medusa v2 store and a Next.js 16 storefront in one monorepo, heavily extended. The storefront has a React Three Fiber configurator with a colour sweep that runs from hem to hood, woven 3D cloth for shawls, and a cart line that stores each customer's design. The price is worked out on the server: the base garment plus a charge per printed zone. On the admin side, I added a 3D product editor, a print-design library, job sheets, a revenue dashboard and staff roles, built in-house instead of paying for a licence.",
      },
      {
        heading: "A 3D pipeline, end to end",
        body:
          "Every garment is modelled with Python scripts in Blender, then compressed with glTF-Transform so it loads quickly on a phone. When staff save a product, the backend launches Blender itself, renders up to four colourways and adds the pictures to the shop. No photo shoot is needed for a new colour.",
      },
      {
        heading: "Getting it ready to launch",
        body:
          "The store isn't public yet. It's set up to run on AWS with Docker, systemd and Caddy. Testing that setup surfaced a stale-catalogue bug after product edits, which I fixed by having the storefront refresh catalogue data every 60 seconds.",
      },
    ],
    stack: [
      { group: "Storefront", items: ["Next.js 16", "React 19", "Three.js", "React Three Fiber", "GSAP", "Lenis", "Tailwind CSS", "Zustand"] },
      { group: "Commerce backend", items: ["Medusa v2", "Node.js", "PostgreSQL", "Redis", "Custom admin extensions"] },
      { group: "3D pipeline", items: ["Blender (Python)", "glTF-Transform", "meshopt", "WebP"] },
      { group: "Infrastructure", items: ["AWS", "Docker", "systemd", "Caddy", "Turborepo"] },
    ],
    gallery: [
      { src: "/images/projects/rang-rail/laptop-home.webp", alt: "Rang Rail home page on a laptop: eight 3D garments hanging on a rail", caption: "\"Pick one off the rail\": the home page is a live 3D clothes rail." },
      { src: "/images/projects/rang-rail/product-colour-sweep.webp", alt: "Hoodie product page with colour rail, print zones and sizes", caption: "The product page mid colour change, with print zones and sizes alongside." },
      { src: "/images/projects/rang-rail/laptop-admin.webp", alt: "Admin 3D editor showing colours, colour groups and a live preview", caption: "The admin 3D editor: staff set colours, groups and print zones with a live preview." },
      { src: "/images/projects/rang-rail/blender-renders.webp", alt: "Three hoodie renders produced by Blender on the server", caption: "Studio renders produced by Blender on the server when a product is saved." },
    ],
  },
  {
    slug: "glamverse",
    title: "GlamVerse",
    summary:
      "An AI fashion store where shoppers see clothes on themselves before buying, get style advice from their own photo, and chat with a voice-enabled AI stylist.",
    tags: ["Next.js", "Gemini", "FastAPI", "MediaPipe", "Firebase"],
    color: "var(--palette-orchid)",
    year: "2026",
    role: "Developer. Built the full app for a university final-year project team",
    platform: "Web app · AI",
    links: { repo: "https://github.com/Rehman-AD/tryon" },
    cover: { src: "/images/projects/glamverse/cover.webp", alt: "GlamVerse landing page on a laptop: Fashion Meets Intelligence", fit: "contain" },
    highlights: [
      "Virtual try-on: upload a photo and see yourself wearing any product in the store, or any garment photo you bring",
      "Upload guard: an AI check rejects banners, posters and non-clothing images before a try-on runs",
      "Style analysis from one photo (face shape, skin tone, body type), with outfit suggestions by occasion, weather and budget",
      "AI stylist chat that knows your analysis, with voice input and spoken replies",
      "A complete store: catalogue and filters, wishlist, cart, cash-on-delivery checkout, order history and an admin panel",
    ],
    sections: [
      {
        heading: "The brief",
        body:
          "A university final-year project team needed an online fashion store that removes the guesswork from buying clothes online. I built the whole application: the Next.js storefront, the AI features and a separate Python service for photo analysis.",
      },
      {
        heading: "Virtual try-on",
        body:
          "The browser resizes the shopper's photo and the garment image, and an AI check confirms both are suitable. The server then asks Google's Gemini image models to redraw the person wearing the garment, keeping their face, pose and background. If one model is unavailable it falls back to the next, and if all of them fail the shopper still gets a written styling suggestion instead of an error.",
      },
      {
        heading: "Style analysis",
        body:
          "A FastAPI service reads a single photo. YOLOv8 finds the person, MediaPipe maps 478 face landmarks and the body's pose, and the skin tone is measured from a cheek sample and placed on the 10-point Monk scale. Those results feed a recommendation engine that suggests outfits for the chosen occasion, weather and budget. When a Claude vision key is configured it's used first, with the local models as the fallback.",
      },
      {
        heading: "Built to keep working",
        body:
          "API keys stay on the server, every request is logged with an ID and timing, and each AI feature fails gracefully: a missing key or a busy model shows a clear message instead of breaking the store.",
      },
    ],
    stack: [
      { group: "Frontend", items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4"] },
      { group: "AI", items: ["Gemini image models", "Gemini 2.0 Flash", "Claude vision (optional)", "Deepgram speech-to-text"] },
      { group: "Computer vision", items: ["Python", "FastAPI", "YOLOv8", "MediaPipe", "OpenCV"] },
      { group: "Data & auth", items: ["Firebase Authentication", "Firebase Realtime Database"] },
    ],
    gallery: [
      { src: "/images/projects/glamverse/laptop-store.webp", alt: "GlamVerse store on a laptop with category filters and featured products", caption: "The store: categories, search by name or #tag, and featured pieces." },
      { src: "/images/projects/glamverse/product-sheet.webp", alt: "Product sheet for the Midnight Velvet Dress with sizes, colours and a Virtual Try-On button", caption: "Every product opens a sheet with sizes, colours, stock and a one-click virtual try-on." },
      { src: "/images/projects/glamverse/custom-tryon.webp", alt: "Custom virtual try-on page with upload areas for your photo and a garment", caption: "Custom try-on: bring your own photo and any garment image." },
      { src: "/images/projects/glamverse/ai-analysis.webp", alt: "AI analysis page with camera capture and occasion, weather and budget preferences", caption: "Style analysis: capture or upload a photo, set the occasion, weather and budget." },
      { src: "/images/projects/glamverse/laptop-chat.webp", alt: "The GlamVerse AI stylist chat open over the store", caption: "The AI stylist, with suggested questions and a microphone for voice input." },
      { src: "/images/projects/glamverse/phones.webp", alt: "GlamVerse landing page and store on two phones", caption: "Fully responsive on phones." },
    ],
  },
  {
    slug: "luma-voice-host",
    title: "Luma Voice Host",
    summary:
      "A real-time AI voice agent that answers a restaurant's calls, checks availability and books, changes or cancels tables, and never invents a free one.",
    tags: ["Python", "LiveKit", "Twilio SIP", "OpenAI", "Docker"],
    color: "var(--palette-ok)",
    year: "2026",
    role: "Solo engineer. Built as a technical assessment for Parse AI",
    platform: "Voice AI agent",
    links: { repo: "https://github.com/Rehman-AD/PARSE-AI" },
    cover: { src: "/images/projects/luma-voice-host/cover.webp", alt: "The Luma Bistro voice-agent client on a laptop, mid-call", fit: "contain" },
    highlights: [
      "Talk to it in the browser, or call a real phone number routed through Twilio SIP into LiveKit",
      "Cannot invent availability: a booking only goes through for a slot it actually checked during the same call, enforced in code rather than in the prompt",
      "Three layers of duplicate protection, including idempotency keys built from a hash of the booking details",
      "Retries a temporary API failure exactly once, and is never allowed to confirm a booking that failed",
      "Hands the caller to a person with a summary and the last few turns of the conversation",
      "Logs latency for each stage of a call: end of speech, transcription, model and speech synthesis",
    ],
    sections: [
      {
        heading: "The brief",
        body:
          "Parse AI provided a mock reservations API for a fictional restaurant, Luma Bistro, and seven test scenarios. The task was a phone agent that takes, changes and cancels bookings. I built it solo over two days.",
      },
      {
        heading: "How a call flows",
        body:
          "A caller connects from the browser over WebRTC, or by phone through Twilio and LiveKit SIP. A LiveKit agent worker joins the room and runs a pipeline: Deepgram for speech-to-text, GPT-4.1 mini to decide, and Cartesia to speak. Turn detection and noise cancellation are tuned for phone audio. The model can only act through six tools, which check and clean every input before a single HTTP client talks to the API.",
      },
      {
        heading: "Built to be trusted, not just to sound right",
        body:
          "The dangerous failure in a booking agent isn't an outage. It's the agent confirming a table that doesn't exist. So the hard rules live in code: a slot must be checked before it can be booked, duplicate bookings are blocked three ways, phone numbers are normalised before every lookup, and errors are written as instructions the model can recover from in one turn. The repo ships with 36 deterministic tests and passes all 7 of the assessment's scenarios.",
      },
      {
        heading: "Infrastructure",
        body:
          "Phone routing is set up from code (Twilio trunk, LiveKit inbound trunk and dispatch rule) and is safe to re-run. The agent has a hardened multi-stage Docker image, and there's a script to deploy the API to Google Cloud Run. The cloud deployment is scripted but wasn't run as part of the assessment.",
      },
    ],
    stack: [
      { group: "Voice AI", items: ["LiveKit Agents", "Deepgram Nova-3", "GPT-4.1 mini", "Cartesia Sonic-3", "Silero VAD", "Krisp noise cancellation"] },
      { group: "Telephony", items: ["Twilio Elastic SIP", "LiveKit SIP", "WebRTC"] },
      { group: "Backend", items: ["Python", "FastAPI", "httpx", "pydantic"] },
      { group: "DevOps & quality", items: ["Docker", "Google Cloud Run", "pytest", "ruff"] },
    ],
    results: [
      { value: "7/7", label: "assessment scenarios passing" },
      { value: "36", label: "deterministic tests" },
    ],
    gallery: [
      { src: "/images/projects/luma-voice-host/phones.webp", alt: "The voice client on two phones: call controls and the live transcript", caption: "The browser client on mobile: call controls, latency panel and live transcript." },
      { src: "/images/projects/luma-voice-host/client.webp", alt: "Luma Bistro reservations client mid-call", caption: "Illustrative mid-call state of the browser client. The conversation follows the assessment's \"unavailable time\" scenario, and the times offered are the ones the system actually had free." },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
