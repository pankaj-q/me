<div align="center">

# Pankaj Kumar — Backend Developer

**Minimal editorial developer portfolio built with React 19, TypeScript, Vite 8, Tailwind CSS v4, Framer Motion, and a zero-dependency Web Audio micro-sound engine.**

[![React](https://img.shields.io/badge/React-19-111111?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-111111?style=flat-square&logo=typescript&logoColor=3178C6)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-111111?style=flat-square&logo=vite&logoColor=646CFF)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-111111?style=flat-square&logo=tailwindcss&logoColor=06B6D4)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-15-111111?style=flat-square&logo=framer&logoColor=white)](https://motion.dev)

</div>

---

## Overview

A fast, static, single-page portfolio designed around high-contrast editorial typography (`Instrument Serif`, `Inter`, `JetBrains Mono`), purposeful motion, and tactile feedback—without visual clutter or heavy runtime overhead.

### Key Features

- **Editorial Typography & Highlight Effects** — Animated marker-sweep highlights (`Highlight.tsx`) behind key phrases paired with a restrained monochrome palette.
- **Light & Dark Themes** — Persistent theme toggle (`localStorage`) with a pre-paint initialization script (`public/theme-init.js`) for zero white-flash on reload and strict CSP compatibility.
- **Tactile Web Audio Micro-Sounds** — Synthesized `18–65 ms` audio cues (`click`, `switch`, `copy`, `open`, `close`) generated in-browser via the Web Audio API (`src/lib/sound.tsx`), with a navbar mute/unmute pill.
- **One-by-One Project Spotlight & Episode Rail** — Displays one active project at a time with `2.2s` looping `.mp4` UI previews, horizontal slide & drag-to-swipe transitions, optional auto-slide with a live progress indicator, category filters, and an interactive architecture modal (`ProjectModal.tsx`).
- **60-Second Intro Studio Frame** — Widescreen `16:9` frame (`IntroVideo.tsx`) featuring a film vignette, subtle grain overlay, live timecode, lower-third typography, and custom playback controls. Local preview picking is gated behind `import.meta.env.DEV` so production visitors only see the player.
- **Resume Preview Modal** — Cross-browser inline preview (`public/media/resume-preview.png`) before downloading `public/Pankaj_Kumar_Resume.pdf`.

---

## Featured Projects

| # | Project | Category | Live Demo | Source |
|---|---|---|---|---|
| `01` | **AstraAI** — Multi-Agent AI Workspace | AI & Agents | [astra.bpankaj.online](https://astra.bpankaj.online) | [GitHub](https://github.com/pankaj-q/astraAI) |
| `02` | **Vync** — Real-Time Chat Infrastructure | Backend & Systems | [vync.bpankaj.online](https://vync.bpankaj.online) | [GitHub](https://github.com/pankaj-q/Vync) |
| `03` | **HearthAir** — Winter Smog Advisory Engine | Backend & Systems | [hearthair.bpankaj.online](https://hearthair.bpankaj.online) | [GitHub](https://github.com/pankaj-q/HearthAir) |
| `04` | **Kinetic** — Autonomous Career Agent OS | AI & Agents | [kinetic.bpankaj.online](https://kinetic.bpankaj.online) | [GitHub](https://github.com/pankaj-q/kinetic) |
| `05` | **Voxly** — Local macOS Voice-to-Text | Full-Stack & Native | [voxly.bpankaj.online](https://voxly.bpankaj.online) | [GitHub](https://github.com/pankaj-q/Voxly) |
| `06` | **GoSafe** — Intercity Bus Booking Platform | Full-Stack & Native | [gosafe.bpankaj.online](https://gosafe.bpankaj.online) | [GitHub](https://github.com/pankaj-q/GoSafe) |
| `07` | **WeatherGPT** — Conversational Weather Intelligence | AI & Agents | [weathergpt.bpankaj.online](https://weathergpt.bpankaj.online) | [GitHub](https://github.com/pankaj-q/weatherGPT1) |

---

## Project Structure

```text
├── index.html                        # Document shell, Google Fonts & CSP-safe theme init
├── vercel.json                       # Vercel security headers, CSP & asset caching rules
├── public/
│   ├── favicon.svg                   # Monogram favicon
│   ├── theme-init.js                 # Pre-paint dark mode class initializer
│   ├── Pankaj_Kumar_Resume.pdf       # Downloadable resume PDF
│   └── media/                        # 2.2s looping project .mp4s, .jpg posters & resume-preview.png
└── src/
    ├── App.tsx                       # Root layout, theme/sound providers & resume modal state
    ├── main.tsx                      # React 19 entry point
    ├── index.css                     # CSS custom properties (light & dark tokens) + Tailwind v4
    ├── data/
    │   └── portfolio.ts              # Typed profile, projects, experience, leadership, education & stack
    ├── lib/
    │   ├── soundContext.ts           # Sound context & useSound() hook
    │   ├── sound.tsx                 # Zero-dependency Web Audio synthesizer
    │   ├── themeContext.ts           # Theme context & useTheme() hook
    │   └── theme.tsx                 # Light & Dark theme provider
    └── components/
        ├── Highlight.tsx             # Animated marker-sweep typography highlight
        ├── Icons.tsx                 # Brand SVG icons (GitHub, LinkedIn)
        ├── Navbar.tsx                # Sticky nav, Resume trigger, theme toggle & sound pill
        ├── Hero.tsx                  # Editorial headline, CTAs & one-click email copy
        ├── IntroVideo.tsx            # Edited-style 60s intro video frame
        ├── ProjectsSection.tsx       # Category filters, one-by-one spotlight & episode rail
        ├── ProjectModal.tsx          # Project architecture & engineering highlights modal
        ├── ResumeModal.tsx           # Cross-browser PDF resume preview & download modal
        ├── ExperienceSection.tsx     # Internship, education, T&P leadership & technical stack
        └── Footer.tsx                # Contact pills (primary + iCloud email, phone) & colophon
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start development server (http://localhost:5173)
npm run dev

# Run linter (oxlint)
npm run lint

# Typecheck & build production bundle into dist/
npm run build

# Preview production build locally
npm run preview
```

---

## Updating the 60-Second Intro Video

Upload your compressed `intro.mp4` to a private **S3 bucket** fronted by **CloudFront (OAC)** and set `VITE_INTRO_VIDEO_URL` (see `.env.example`) in Vercel Environment Variables—or place it at `public/intro.mp4`.

- **During local development (`npm run dev`):** A **Preview local video** button is visible in the intro section so you can test local clips without committing them.
- **In production (`npm run build`):** The upload/preview button is stripped via `import.meta.env.DEV`—visitors only see the video player.
- **Updating without redeploying Vercel:** Overwrite `intro.mp4` in S3 and invalidate CloudFront:

```bash
aws s3 cp ./intro.mp4 s3://<your-bucket>/intro.mp4 --content-type "video/mp4" --cache-control "no-cache, max-age=0"
aws cloudfront create-invalidation --distribution-id <YOUR_DISTRIBUTION_ID> --paths "/intro.mp4"
```

---

## Deploying to Vercel (Recommended)

`vercel.json` is preconfigured with Vite build settings, SPA routing, strict security headers (CSP, HSTS, `X-Frame-Options: DENY`, `nosniff`), and asset caching rules.

```bash
# Deploy directly from CLI (no Git repo required)
npx vercel --prod
```

Or connect your GitHub repository in Vercel (**Framework Preset:** `Vite`, **Build Command:** `npm run build`, **Output Directory:** `dist`) for automatic deployments on every push.

To update your intro video on Vercel later, replace `public/intro.mp4` and redeploy (`npx vercel --prod` or `git push`).

---

## Deploying to AWS (S3 + CloudFront)

1. Build the static bundle:
   ```bash
   npm run build
   ```
2. Upload `dist/` to a **private S3 bucket** (keep *Block all public access* enabled) fronted by **CloudFront Origin Access Control (OAC)** with HTTPS redirect enabled:
   ```bash
   # Immutable cache for hashed assets & media previews
   aws s3 sync dist/assets s3://<your-bucket>/assets --cache-control "public, max-age=31536000, immutable"
   aws s3 sync dist/media s3://<your-bucket>/media --cache-control "public, max-age=31536000, immutable"

   # Immediate revalidation for entry HTML, theme script & resume PDF
   aws s3 sync dist s3://<your-bucket> --exclude "assets/*" --exclude "media/*" --cache-control "no-cache, no-store, must-revalidate"
   ```
3. Attach a CloudFront **Response Headers Policy** with security headers:
   - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
   - `X-Content-Type-Options: nosniff`
   - `X-Frame-Options: DENY`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
   - `Content-Security-Policy`:
     ```text
     default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; media-src 'self' blob:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'
     ```

---

## Contact

**Pankaj Kumar** · B.Tech IT & CSE ('27)
- Email: `codepankaj84@gmail.com` · `pankajq@icloud.com`
- GitHub: [github.com/pankaj-q](https://github.com/pankaj-q)
- LinkedIn: [linkedin.com/in/pankaj-q](https://www.linkedin.com/in/pankaj-q/)
