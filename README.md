# COVENANT — Corporate Website

Production foundation for **COVENANT**, a global trading company. This repository is structured as two independent applications—a Next.js frontend (`/frontend`) and an Express TypeScript API (`/backend`)—managed from a single root workspace.

## Folder Structure

```text
covenant/
├── frontend/          # Next.js (App Router) + TypeScript + Tailwind CSS
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   ├── providers/
│   │   │   ├── sections/
│   │   │   └── ui/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── lib/
│   │   └── types/
│   ├── public/images/
│   ├── .env.local.example
│   └── package.json
├── backend/           # Node.js + Express + TypeScript (strict)
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── validators/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── .env.example
│   └── package.json
├── .gitignore
├── package.json
└── README.md
```

## Prerequisites

- **Node.js** >= 20.x
- **npm** >= 10.x

## Setup Steps

1. **Install dependencies** (root, frontend, and backend):
   ```bash
   npm run install:all
   ```
   *(Or install each folder independently: `npm install` in root, `frontend/`, and `backend/`.)*

2. **Configure environment variables**:
   - Copy `frontend/.env.local.example` to `frontend/.env.local`
     ```env
     NEXT_PUBLIC_API_URL=http://localhost:5000/api
     ```
   - Copy `backend/.env.example` to `backend/.env` and update values as needed:
     ```env
     PORT=5000
     NODE_ENV=development
     CLIENT_URL=http://localhost:3000
     SMTP_HOST=smtp.example.com
     SMTP_PORT=587
     SMTP_USER=your-smtp-user
     SMTP_PASS=your-smtp-password
     MAIL_TO=inquiries@covenant.example.com
     ```

3. **Run both servers in development**:
   ```bash
   npm run dev
   ```
   - Frontend: `http://localhost:3000`
   - Backend API: `http://localhost:5000/api`

## Available Scripts

### Root (`/`)
- `npm run dev` — Run frontend and backend concurrently
- `npm run dev:frontend` — Run only the Next.js dev server
- `npm run dev:backend` — Run only the Express dev server
- `npm run build` — Build both backend and frontend
- `npm run install:all` — Install dependencies in root, `/frontend`, and `/backend`

### Frontend (`/frontend`)
- `npm run dev` — Start Next.js development server (port 3000)
- `npm run build` — Create production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run `tsc --noEmit`
- `npm run format:check` — Check formatting with Prettier

### Backend (`/backend`)
- `npm run dev` — Start Express server with `tsx watch` (port 5000)
- `npm run build` — Compile TypeScript to `dist/`
- `npm run start` — Run compiled production server (`node dist/server.js`)
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run `tsc --noEmit`
- `npm run format:check` — Check formatting with Prettier

## Customizing Content, Colors, and Images

- **Editable Copy & Navigation**: Update [frontend/src/data/content.ts](frontend/src/data/content.ts) for brand, navigation, Hero, and About copy, and [frontend/src/data/products.ts](frontend/src/data/products.ts) for the 8 collection products (`flavour`, `origin`, `packaging`, and optional `featuredImage`).
- **Design Tokens & Colors**: Update [frontend/tailwind.config.ts](frontend/tailwind.config.ts) (`ink`, `gold`, `cream`, `primary`, `muted`, `hairline`, typography `clamp()` scales, and gradient backgrounds).
- **Images & Vector Assets**: Replace files in `frontend/public/images/`:
  - `hero-ship.webp` — Hero aerial cargo ship background
  - `about-warehouse.webp` — About section warehouse visual
  - `wave.svg` — Flowing gold wave asset (animated via `frontend/src/components/ui/WaveDivider.tsx`)
  - `collection/*.webp` — 8 product card photographs (`turmeric`, `red-chillies`, `black-pepper`, `cinnamon`, `tea-coffee`, `kesar`, `green-chillies`, `cardamom`) and dedicated `*-detail.webp` assets
  - `markets/` — `markets-ship.webp` and `markets-bg.webp` for the Global Markets section
  - `quality/` — `quality-inspection.webp` and `quality-bg.webp` for the Quality & Compliance section

## API Endpoints

All responses follow `{ success: boolean, data?, message?, errors? }`.

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check (`{ success: true, data: { status: "ok", timestamp } }`) |
| `POST` | `/api/inquiries` | Submit an inquiry (`{ name, email, company, phone?, message }`) |
