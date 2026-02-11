# Overview

This is a personal portfolio website for Abdulrahman Al-Asbahi (عبد الرحمن الأصبحي), a Front-End Developer & UI Designer based in Yemen. The site is a bilingual (Arabic-primary, RTL layout) single-page application with a high-end minimal aesthetic showcasing an about section, services, projects, and a contact form with WhatsApp integration. Built as a full-stack TypeScript application with a React frontend and Express backend, backed by PostgreSQL.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript, bundled via Vite
- **Routing**: Wouter (lightweight client-side router) — currently only two routes: Home (`/`) and 404
- **State Management / Data Fetching**: TanStack React Query for server state, with a custom `apiRequest` helper for mutations and a default query function that fetches from the URL stored in `queryKey`
- **UI Components**: shadcn/ui (new-york style) built on Radix UI primitives, styled with Tailwind CSS and class-variance-authority
- **Animations**: Framer Motion for scroll-triggered animations and transitions
- **Forms**: React Hook Form with Zod validation via `@hookform/resolvers` — validation schemas are shared between client and server
- **Styling**: Tailwind CSS with CSS custom properties for theming (light/dark mode support via `.dark` class). The app defaults to dark mode (`class="dark"` on HTML element). Custom fonts: Cairo (Arabic), Inter, JetBrains Mono, Fira Code
- **Layout**: RTL (right-to-left) direction, Arabic as primary language

## Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript, executed via `tsx` in development
- **API Structure**: Simple REST API mounted under `/api/`
  - `GET /api/projects` — returns all projects from the database
  - `POST /api/contact` — validates and stores a contact form submission
- **Validation**: Zod schemas defined in `shared/schema.ts`, used on both client and server. `zod-validation-error` provides human-readable error messages
- **Database Seeding**: `server/seed.ts` seeds sample projects on startup if none exist
- **Dev Server**: Vite dev server is integrated as middleware in development mode (via `server/vite.ts`), with HMR support
- **Production**: Client is built to `dist/public`, server is bundled with esbuild to `dist/index.cjs`. Static files are served by Express in production

## Data Storage
- **Database**: PostgreSQL via `node-postgres` (`pg` package)
- **ORM**: Drizzle ORM with `drizzle-zod` for generating Zod schemas from table definitions
- **Schema** (defined in `shared/schema.ts`):
  - `contact_messages` table: id (serial PK), name, email, subject, message, created_at
  - `projects` table: id (serial PK), title, title_ar, description, description_ar, image, tags (text array), link, github, featured
- **Migrations**: Managed via `drizzle-kit push` (`npm run db:push`) — schema is pushed directly to the database
- **Storage Layer**: `server/storage.ts` provides a `DatabaseStorage` class implementing an `IStorage` interface, exposing methods for CRUD operations

## Build System
- **Client Build**: Vite builds the React app to `dist/public`
- **Server Build**: esbuild bundles the server to `dist/index.cjs` as CommonJS, with selective dependency bundling (an allowlist of deps to include in the bundle for faster cold starts)
- **Path Aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`, `@assets/` maps to `attached_assets/`

## Key Design Decisions
- **Shared schema**: Zod validation schemas are defined once in `shared/schema.ts` and used by both frontend forms and backend API validation, ensuring type safety end-to-end
- **No authentication**: This is a public portfolio site with no auth system
- **Single-page design**: The Home page renders all sections (Navbar, Hero, About, Services, Projects, Contact, Footer) as a scrollable single page with smooth-scroll navigation
- **High-end minimal aesthetic**: Clean premium typography, generous whitespace, refined micro-interactions using Framer Motion fadeUp animations with cubic-bezier easing
- **WhatsApp integration**: Contact form submits via WhatsApp (wa.me/967776721262) instead of database storage
- **Services section**: Three services — Creative Design, Responsive Development, Performance Optimization — displayed in numbered list with horizontal dividers

# External Dependencies

- **PostgreSQL**: Required database. Connection via `DATABASE_URL` environment variable
- **Google Fonts**: Cairo, Inter, JetBrains Mono, Fira Code loaded from `fonts.googleapis.com`
- **Replit Plugins** (dev only): `@replit/vite-plugin-runtime-error-modal`, `@replit/vite-plugin-cartographer`, `@replit/vite-plugin-dev-banner` — active only in development on Replit
- **No external APIs**: No third-party API integrations (no auth providers, no payment, no email service). Contact form submissions are stored in the database only