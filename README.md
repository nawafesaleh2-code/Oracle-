# Oracle

A modern publication built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and shadcn/ui.

## Stack

- **Next.js 14** with the App Router and React Server Components
- **TypeScript** in strict mode
- **Tailwind CSS** with design tokens via CSS variables
- **shadcn/ui** primitives (Button, Card, Input, Label, Dropdown Menu, Badge)
- **next-themes** for light / dark / system theming
- **lucide-react** icons

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command              | Description                     |
| -------------------- | ------------------------------- |
| `npm run dev`        | Start the dev server            |
| `npm run build`      | Create a production build       |
| `npm run start`      | Run the production build        |
| `npm run lint`       | Lint with ESLint + Next.js      |
| `npm run type-check` | Run the TypeScript compiler     |

## Project structure

```
app/                       # App Router routes
  layout.tsx               # Root layout with Header, Footer, ThemeProvider
  page.tsx                 # Home page
  articles/[slug]/page.tsx # Article detail page
  subscribe/page.tsx       # Newsletter subscription page
  admin/page.tsx           # Admin dashboard
  globals.css              # Tailwind layers + shadcn CSS variables
components/
  header.tsx               # Responsive site header
  footer.tsx               # Footer with subscribe + app store buttons
  article-card.tsx         # Reusable article preview card
  newsletter-form.tsx      # Subscribe form (used in several places)
  theme-toggle.tsx         # Light / dark / system theme menu
  theme-provider.tsx       # next-themes provider wrapper
  ui/                      # shadcn/ui primitives
lib/
  api.ts                   # Thin client over mock data
  constants.ts             # Site config, nav items
  types.ts                 # Shared TypeScript types
  utils.ts                 # cn(), formatDate, etc.
data/
  articles.ts              # Mock data (temporary)
prisma/                    # Reserved for future Prisma integration
```

## Theming

Theming is powered by `next-themes` with the `class` strategy. The `ThemeToggle`
component exposes light, dark, and system options, and layout-level transitions
are disabled during theme changes to avoid flashes.

## Notes

- Mock data under `data/articles.ts` is intentional and temporary; swap to a
  real data source (e.g. Prisma) when the backend is introduced.
- Tailwind tokens and shadcn styles live in `app/globals.css`.
