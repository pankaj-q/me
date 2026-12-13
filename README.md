# Pankaj Kumar — Portfolio

Minimal editorial developer portfolio built with **React 19**, **Vite**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and a custom **Web Audio API** micro-sound engine.

## Structure

```text
src/
├── data/
│   └── portfolio.ts          # Profile, 7 live projects, experience, education & skills
├── lib/
│   ├── soundContext.ts       # Sound context & useSound() hook
│   ├── sound.tsx             # Zero-dependency Web Audio synthesizer (click, switch, copy, open, close)
│   ├── themeContext.ts       # Theme context & useTheme() hook
│   └── theme.tsx             # Light & Dark theme provider with localStorage persistence
└── components/
    ├── Highlight.tsx         # Marker-sweep typography highlight effect
    ├── Navbar.tsx            # Minimal header + Sound On/Off toggle
    ├── Hero.tsx              # Editorial typography hero + click-to-copy email
    ├── IntroVideo.tsx        # Edited-style 60s intro video studio frame
    ├── ProjectsSection.tsx   # Category filters + project grid
    ├── ProjectCard.tsx       # 2.2s looping .mp4 preview cards
    ├── ProjectModal.tsx      # Architecture & engineering details modal
    ├── ExperienceSection.tsx # Experience, education, certifications & skills
    └── Footer.tsx            # Contact CTA & links
```

## Adding Your 1-Minute Intro Video

Drop your edited 1-minute intro video at:

```text
public/intro.mp4
```

You can also click **Preview local video** inside the intro section to test any local video file directly in the browser without committing it first.

## Commands

```bash
npm install
npm run dev
npm run lint
npm run build
```
