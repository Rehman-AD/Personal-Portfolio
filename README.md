# Portfolio

Next.js 16 · React 19 · GSAP 3.15 (ScrollSmoother, ScrollTrigger, SplitText).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also type-checks)
```

## Where to edit

| What | File |
| --- | --- |
| Name, headline, email, LinkedIn / GitHub / Medium links, skills, jobs | `src/content/site.ts` |
| Projects and case studies (each gets a page at `/work/<slug>`) | `src/content/projects.ts` |
| Photos (cut-outs made with `../tools`, originals in `../assest`) | `public/images/` |
| Colours, type, layout | `src/app/globals.css` |

Set `mediumUser` in `site.ts` and the Writing section pulls your latest three Medium articles automatically (cached for an hour).

## How the motion works

- `src/components/SmoothScroll.tsx` creates **ScrollSmoother** first, then tells every section it's ready.
  Each section builds its ScrollTriggers only after that, in page order, so pinned sections never make the page jump.
- Pinned, scroll-driven sections: photo gallery and Selected work. Everything reverses when you scroll up.
- People who turn on "reduce motion" in their system settings get a still, fully readable page.
- The hero portrait drifts with the mouse and sinks slower than the page as you scroll.

## Making a cut-out from a new photo

Background removal lives in `../tools` (Python venv). The portrait model gives the cleanest edges:

```powershell
cd ..\tools
.venv\Scripts\python.exe -I compare_cutouts.py <photo> <out-folder> birefnet-portrait
.venv\Scripts\python.exe -I save_cutout.py <out-folder>\birefnet-portrait.png ..\web\public\images\<name>.webp
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com: **Add New → Project**, import the repo. If the repo root is `Rehman-port`, set **Root Directory** to `web`.
3. In **Settings → Environment Variables**, add the values from `.env.example` so the contact form can send email.
4. Deploy, then put the final URL into `site.url` in `src/content/site.ts`.
