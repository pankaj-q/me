export type ProjectCategory = 'Backend & Systems' | 'AI & Agents' | 'Full-Stack & Native'

export interface Project {
  id: string
  index: string
  name: string
  tagline: string
  category: ProjectCategory
  year: string
  summary: string
  metrics: string[]
  highlights: string[]
  architecture: string
  stack: string[]
  liveUrl: string
  githubUrl: string
  videoUrl?: string
  posterUrl: string
  featured?: boolean
}

export const PROFILE = {
  name: "Pankaj Kumar",
  role: "Backend Developer / SDE",
  batch: "B.Tech CSE & IT '27",
  location: "India · Open to Backend & Full-Stack Roles",
  email: "codepankaj84@gmail.com",
  secondaryEmail: "pankajq@icloud.com",
  phone: "+91-8449309324",
  github: "https://github.com/pankaj-q",
  linkedin: "https://www.linkedin.com/in/pankaj-q/",
  resumeUrl: "/Pankaj_Kumar_Resume.pdf?v=2",
  introVideoUrl:
    import.meta.env.VITE_INTRO_VIDEO_URL?.trim() ||
    "https://d1z4zh79u18twt.cloudfront.net/intro.mp4",
  bio: "Final-year Information Technology & Computer Science undergraduate engineering distributed Node.js & TypeScript backends, Redis-backed real-time systems, and applied AI workflows deployed on AWS.",
};

export const PROJECTS: Project[] = [
  {
    id: 'lexic',
    index: '01',
    name: 'Lexic',
    tagline: 'Command-Driven AI Shorts Editor',
    category: 'AI & Agents',
    year: '2026',
    summary:
      'Command-driven AI short-video studio that turns raw podcast and talking-head footage into approved 9:16 viral shorts — cut, captioned, and zoomed entirely by typed or spoken commands in English, Hindi, and Hinglish.',
    metrics: ['32 studio SFX', 'whisper-large-v3 ASR', 'Live 9:16 previews', 'npx lexic-ai CLI'],
    highlights: [
      'Built a command-only editing pipeline (no timelines): FFmpeg ingest and word-level ASR feed a free-LLM AI Director that emits Zod-validated ClipEDL JSON for instant, fully reversible 9:16 Remotion previews.',
      'Shipped English, Hindi, and Hinglish captions with script-primed whisper-large-v3, active-word scaling, snap-punch zooms, and 32 locally synthesized royalty-free SFX with contextual word matching.',
      'Packaged a standalone 51 kB `lexic-ai` npm CLI (doctor, presets, analyze-style, edit, studio) alongside an optional multi-user stack with Supabase RLS, B2/R2 24-hour auto-delete uploads, Upstash quotas, and a locked Modal worker.',
    ],
    architecture:
      'Next.js 15 Studio → FFmpeg Ingest + Word-Level ASR → Free LLM AI Director (Zod ClipEDL contract) → Guardrails → Live 9:16 Remotion Preview → MP4 / Instagram Reels Export.',
    stack: ['Next.js 15', 'Remotion', 'FFmpeg', 'Whisper ASR', 'Gemini/Groq', 'Supabase'],
    liveUrl: 'https://lexic.bpankaj.online',
    githubUrl: 'https://github.com/pankaj-q/Lexic',
    videoUrl: '',
    posterUrl: '/media/lexic.jpg',
  },
  {
    id: 'astraai',
    index: '02',
    name: 'AstraAI',
    tagline: 'Multi-Agent AI Workspace',
    category: 'AI & Agents',
    year: '2026',
    featured: true,
    summary:
      'Service-oriented multi-agent AI platform routing requests across 8 specialized agents behind a unified API gateway, deployed on AWS ECS & CloudFront.',
    metrics: ['5 Node.js services', '16 REST endpoints', '8 AI agents', 'AWS ECS + CloudFront'],
    highlights: [
      'Architected the backend as 5 independent Node.js microservices behind a single API gateway with 16 REST endpoints.',
      'Built a LangGraph router that dispatches queries to 8 agents (chat, web search, coding, PDF Q&A, presentations, image RAG) with per-user Redis rate limits.',
      'Integrated Google Firebase sign-in, Redis-backed HttpOnly sessions, Razorpay credit billing, and automated GitHub Actions OIDC deployment to AWS.',
    ],
    architecture:
      'Browser → CloudFront → ALB → API Gateway (:8000) → Auth / Chat / Agent / Billing Services → MongoDB Atlas + ElastiCache Redis + Qdrant + S3.',
    stack: ['React 19', 'Node.js 24', 'Express 5', 'LangGraph', 'MongoDB', 'Redis', 'Qdrant', 'AWS ECS'],
    liveUrl: 'https://astra.bpankaj.online',
    githubUrl: 'https://github.com/pankaj-q/astraAI',
    videoUrl: '/media/astraai.mp4',
    posterUrl: '/media/astraai.jpg',
  },
  {
    id: 'vync',
    index: '03',
    name: 'Vync',
    tagline: 'Real-Time Chat Infrastructure',
    category: 'Backend & Systems',
    year: '2026',
    featured: true,
    summary:
      'Low-latency Socket.io messaging system engineered with Redis presence, cursor-based pagination, S3 media pipelines, and Dockerized Nginx load balancing.',
    metrics: ['~216 req/s load-tested', '99.98% success', '382 ms median', '100+ concurrent/proc'],
    highlights: [
      'Built real-time messaging with Socket.io and Redis with cursor-based pagination, supporting 100+ concurrent users per Node.js process.',
      'Implemented dual-token JWT auth (access + refresh), Google OAuth 2.0, and a 60 req/min Redis rate limiter.',
      'Stored verified media on AWS S3 via Multer-S3 and load-balanced Dockerized Node.js instances behind Nginx; benchmarked with autocannon (100 connections, 30s).',
    ],
    architecture:
      'React Client → Nginx Load Balancer → Dockerized Node.js + Socket.io Nodes → Redis (Presence & Rate Limit) + MongoDB Atlas + AWS S3.',
    stack: ['React 19', 'Node.js', 'Socket.io', 'Redis', 'MongoDB', 'AWS S3', 'Docker', 'Nginx'],
    liveUrl: 'https://vync.bpankaj.online',
    githubUrl: 'https://github.com/pankaj-q/Vync',
    videoUrl: '/media/vync.mp4',
    posterUrl: '/media/vync.jpg',
  },
  {
    id: 'hearthair',
    index: '04',
    name: 'HearthAir',
    tagline: 'Winter Smog Advisory Engine',
    category: 'Backend & Systems',
    year: '2026',
    featured: true,
    summary:
      'Full-stack air-quality platform computing live PM2.5, US AQI, and cleanest 2-hour ventilation windows with request-coalescing cache and SQLite WAL.',
    metrics: ['10:1 cache coalescing', '10 REST endpoints', '5m fresh / 60m stale', 'Vitest suite'],
    highlights: [
      'Built live PM2.5, US AQI, and 24-hour ventilation window recommendations powered by the Open-Meteo API.',
      'Engineered stale-while-revalidate caching (5-minute fresh, 60-minute stale) so 10 simultaneous requests trigger only 1 upstream API call, alongside 20–120 req/min rate limits.',
      'Designed 10 typed Hono REST endpoints backed by Node 24 built-in SQLite WAL and verified contracts with Vitest.',
    ],
    architecture:
      'React 19 + TypeScript → Hono API on Node 24 → Request-Coalescing Cache + Rate Limiter → SQLite WAL + Open-Meteo & Gemini Advisor.',
    stack: ['React 19', 'TypeScript', 'Hono', 'Node.js 24', 'SQLite WAL', 'Vitest', 'Tailwind v4'],
    liveUrl: 'https://hearthair.bpankaj.online',
    githubUrl: 'https://github.com/pankaj-q/HearthAir',
    videoUrl: '/media/hearthair.mp4',
    posterUrl: '/media/hearthair.jpg',
  },
  {
    id: 'kinetic',
    index: '05',
    name: 'Kinetic',
    tagline: 'Autonomous Career Agent OS',
    category: 'AI & Agents',
    year: '2026',
    featured: true,
    summary:
      'Multi-tenant ReAct career agent scanning live ATS feeds, scoring job fit against candidate profiles, and dispatching tailored applications via Telegram & SMTP.',
    metrics: ['Gemini 2.0 ReAct loop', 'Multi-tenant isolation', '10:00 AM cron agent', 'Telegram + SMTP'],
    highlights: [
      'Built a multi-turn Gemini 2.0 ReAct agent loop scanning Greenhouse, Lever, and RemoteOK feeds with >=80% skill-fit scoring.',
      'Designed strict multi-tenant workspace isolation so visitors connect private resumes, Telegram bot tokens, and application queues without credential bleed.',
      'Added scheduled 10:00 AM daily autonomous routines, tailored cover letter synthesis, and inbound recruiter email classification.',
    ],
    architecture:
      'React 19 + Vite → Express + TypeScript Server → Gemini 2.0 ReAct Loop + ATS Scrapers → Isolated Tenant Store + Telegram/SMTP Telemetry.',
    stack: ['TypeScript', 'React 19', 'Node.js', 'Gemini 2.0', 'Tailwind v4', 'Docker'],
    liveUrl: 'https://kinetic.bpankaj.online',
    githubUrl: 'https://github.com/pankaj-q/kinetic',
    videoUrl: '/media/kinetic.mp4',
    posterUrl: '/media/kinetic.jpg',
  },
  {
    id: 'voxly',
    index: '06',
    name: 'Voxly',
    tagline: 'Local macOS Voice-to-Text',
    category: 'Full-Stack & Native',
    year: '2026',
    summary:
      'Privacy-first macOS menu bar dictation tool powered by WhisperKit CoreML GPU, Apple Speech, 80 Hz audio filtering, and Hinglish bilingual cleanup.',
    metrics: ['3.7 MB package', 'Swift 6 + CoreML', 'npx voxly', 'Offline + Hinglish'],
    highlights: [
      'Engineered a native Swift 6 + SwiftUI/AppKit menu bar app running WhisperKit on Apple Silicon Metal/CoreML GPU with zero cloud lock-in.',
      'Implemented an 80 Hz high-pass filter + RMS normalization pipeline, floating FFT waveform HUD, and offline Hinglish/English cleanup rules.',
      'Published to npm (`npm install -g voxly`) as a 3.7 MB prebuilt binary distribution requiring zero Xcode toolchain setup.',
    ],
    architecture:
      'CoreAudio Capture (80 Hz HPF) → WhisperKit CoreML / Apple Speech → Smart Cleanup Rules → CGEvent Cursor Paste across any macOS app.',
    stack: ['Swift 6', 'SwiftUI', 'WhisperKit', 'CoreML', 'macOS AppKit', 'npm CLI'],
    liveUrl: 'https://voxly.bpankaj.online',
    githubUrl: 'https://github.com/pankaj-q/Voxly',
    videoUrl: '/media/voxly.mp4',
    posterUrl: '/media/voxly.jpg',
  },
  {
    id: 'gosafe',
    index: '07',
    name: 'GoSafe',
    tagline: 'Intercity Bus Booking Platform',
    category: 'Full-Stack & Native',
    year: '2026',
    summary:
      'End-to-end Indian bus ticketing platform with interactive upper/lower deck seat maps, 10-minute seat holds, dual Stripe/Razorpay webhooks, and PDF e-tickets.',
    metrics: ['10-min seat locks', 'Stripe + Razorpay', 'PDF e-tickets', 'Next.js 16 + Prisma 7'],
    highlights: [
      'Built multi-deck interactive seat selection with 10-minute transactional seat holds, GST calculation, and offer code validation.',
      'Implemented idempotent payment verification via Stripe Checkout and Razorpay webhooks, plus server-generated PDF tickets via pdf-lib.',
      'Added Resend email & Twilio WhatsApp ticket delivery alongside a Gemini support assistant capable of OTP-verified cancellations.',
    ],
    architecture:
      'Next.js 16 App Router → Prisma 7 (LibSQL/Turso) → NextAuth v5 + Stripe/Razorpay Webhooks → pdf-lib + Resend/Twilio.',
    stack: ['Next.js 16', 'React 19', 'Prisma 7', 'NextAuth v5', 'Razorpay', 'Stripe', 'Gemini'],
    liveUrl: 'https://gosafe.bpankaj.online',
    githubUrl: 'https://github.com/pankaj-q/GoSafe',
    videoUrl: '/media/gosafe.mp4',
    posterUrl: '/media/gosafe.jpg',
  },
  {
    id: 'weathergpt',
    index: '08',
    name: 'WeatherGPT',
    tagline: 'Conversational Weather Intelligence',
    category: 'AI & Agents',
    year: '2026',
    summary:
      'Bilingual weather assistant built for India combining live Open-Meteo telemetry, IMD-style color-coded alerts, and English/Hindi/Hinglish AI advisories.',
    metrics: ['IMD Yellow/Orange/Red', 'EN / HI / Hinglish', '12h + 7d forecast', 'Next.js + Python'],
    highlights: [
      'Combines real-time city telemetry (temperature, humidity, UV, precipitation) with automated IMD-style Green/Yellow/Orange/Red severity triggers.',
      'Delivers practical day-planning advisories and conversational Q&A in English, Hindi, and Hinglish without confusing units.',
      'Dual-interface architecture sharing live data between a Next.js + Framer Motion public web app and a Python Streamlit analytics app.',
    ],
    architecture:
      'Next.js 16 + Framer Motion / Python Streamlit → Open-Meteo Telemetry + Alert Engine → LLM Multilingual Advisory & Chat.',
    stack: ['Next.js 16', 'TypeScript', 'Framer Motion', 'Python', 'Streamlit', 'Tailwind v4'],
    liveUrl: 'https://weathergpt.bpankaj.online',
    githubUrl: 'https://github.com/pankaj-q/weatherGPT1',
    videoUrl: '/media/weathergpt.mp4',
    posterUrl: '/media/weathergpt.jpg',
  },
]

export const EXPERIENCE = [
  {
    role: 'Web Development Intern',
    org: 'Tech Mahindra Limited',
    location: 'Noida, UP',
    period: 'Jun 2026 – Jul 2026',
    points: [
      'Built full-stack features with Node.js and React for internal enterprise applications.',
      'Refactored backend middleware to enforce request validation and tighten API security.',
      'Delivered modular backend services in an Agile team using a Git-based workflow.',
    ],
  },
]

export const EDUCATION = {
  institution: 'Rajkiya Engineering College (AKTU)',
  location: 'Azamgarh, UP',
  degree: 'B.Tech, Computer Science & Information Technology',
  period: 'Expected May 2027',
  grade: 'CGPA: 7.96 / 10 (~72%)',
}

export const LEADERSHIP = [
  {
    role: 'General Secretary — Training & Placement Cell',
    org: 'Rajkiya Engineering College, Azamgarh',
    points: [
      'Supported placement activities and coordinated students and volunteers.',
      'Organised meetings and communicated with recruiters.',
    ],
  },
]

export const CREDENTIALS = [
  'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate (Nov 2025 – Nov 2027)',
  'Solved 150+ LeetCode problems in Java (arrays, linked lists, trees, graphs, dynamic programming)',
  'Actively participate in hackathons.',
]

export const SKILL_GROUPS = [
  { label: 'Languages', items: ['Java', 'JavaScript', 'TypeScript', 'SQL', 'Swift'] },
  { label: 'Backend & Real-Time', items: ['Node.js', 'Express.js', 'Hono', 'REST APIs', 'JWT', 'Socket.io'] },
  { label: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion'] },
  { label: 'Databases & Cache', items: ['MongoDB', 'PostgreSQL', 'Redis', 'SQLite', 'Prisma'] },
  { label: 'Cloud & Core CS', items: ['AWS (EC2, S3, ECS)', 'Docker', 'Nginx', 'GitHub Actions', 'DSA · OOP · DBMS · OS · CN'] },
]
