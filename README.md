# THE HIND GURU ACADEMY — EdTech Ecosystem (`hind-guru-platform`)

> **Learn. Practice. Achieve.**
> Complete preparation for **NEET-UG, IIT-JEE (Mains & Advanced), Foundation (8th–10th), CUET, CLAT & UPSC** — built with a `#363C7A` Glassmorphism design system, animated 2D characters, Next.js Web Platform, Expo React Native Mobile App, and TypeScript Backend API.

---

## Brand & Content Source
- **Official Website Content Source:** `https://thehindguru.com/`
- **Official Logo URL:** `https://thehindguru.com/images/logo.png`
- **Primary Brand Color:** `#363C7A` (Royal Indigo) + Glassmorphism UI + `#FFD447` Accent Gold
- **Demo Notice:** Real academy content (vision, mission, 10 faculty profiles, courses, testimonials, Okhla/South Ex/Shamli campuses, phone/email) is sourced from `thehindguru.com`. Sample batch pricing, test questions, live stream rooms, payment sandbox, and Guru AI responses without API keys are clearly labelled **Demo Mode**.

---

## Monorepo Structure

```text
hind-guru-platform/
├── apps/
│   ├── web/        # Next.js 15 + React 19 + Tailwind CSS v4 + Framer Motion (23+ routes)
│   ├── mobile/     # Expo + React Native + Expo Router + react-native-svg 2D Animations
│   └── api/        # Express + TypeScript REST API + Prisma PostgreSQL schema + OpenAPI + Tests
├── packages/
│   ├── config/     # Design tokens (#363C7A Glassmorphism) + Official thehindguru.com content
│   ├── types/      # Shared TypeScript domain contracts
│   ├── validation/ # Shared Zod runtime validation schemas
│   ├── api-client/ # Typed cross-platform HTTP client
│   └── ui/         # Shared UI presets & INR formatting helpers
└── docs/           # Architecture, Security & Backup documentation
```

---

## Prerequisites
- **Node.js** `>= 20.0.0` (tested on v24.14.0)
- **npm** `>= 10.0.0` (uses native npm workspaces)
- Optional: Docker Desktop (for PostgreSQL + Redis via `docker-compose.yml`)

---

## Setup & Run Commands

### 1. Install all workspace dependencies
```bash
cd hind-guru-platform
npm install
```

### 2. Configure environment variables (optional for Demo Mode)
```bash
cp .env.example .env
```
All apps work immediately in **Demo Mode** without external API keys.

### 3. Build shared packages
```bash
npm run build --workspace=@hind-guru/config --workspace=@hind-guru/types --workspace=@hind-guru/validation --workspace=@hind-guru/api-client --workspace=@hind-guru/ui
```

### 4. Run Backend API (`http://localhost:4000`)
```bash
npm run dev:api
```
- Health check: `http://localhost:4000/api/v1/health`
- OpenAPI 3.0 Spec: `http://localhost:4000/api/v1/openapi.json`

### 5. Run Next.js Web App (`http://localhost:3000`)
```bash
npm run dev:web
```

### 6. Run Expo React Native Mobile App
```bash
npm run dev:mobile
```
Scan the QR code in Expo Go (Android/iOS) or press `a` (Android emulator) / `i` (iOS simulator) / `w` (web).

---

## Demo Accounts (Password: `HindGuru@2026`)
| Role | Email |
|------|-------|
| Student | `student@hindguru.demo` |
| Faculty | `faculty@hindguru.demo` |
| Admin | `admin@hindguru.demo` |
| Super Admin | `superadmin@hindguru.demo` |

---

## Quality Gates (Typecheck, Lint, Tests, Production Build)
```bash
npm run typecheck
npm run lint
npm run test
npm run build
```
