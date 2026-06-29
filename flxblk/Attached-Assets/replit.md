# FLEXBLOK Design System

An enterprise-grade design system and component documentation site for the FLEXBLOK platform — a decentralized trust and blockchain-identity product suite.

## Run & Operate

- `cd Attached-Assets && PORT=5000 BASE_PATH=/ pnpm --filter @workspace/flexblok-ds run dev` — run the design system (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

- pnpm workspaces, Node.js 20, TypeScript 5
- UI: React 18 + Vite 7
- Styling: Tailwind CSS v4 (CSS-first config via `@theme inline {}` in `src/index.css`)
- Component library: Radix UI primitives + shadcn/ui conventions
- Animation: Framer Motion
- Charts: Recharts
- Routing: Wouter
- Notifications: Sonner

## Where things live

```
Attached-Assets/
├── artifacts/
│   ├── flexblok-ds/          ← main design system app
│   │   └── src/
│   │       ├── components/   ← layout shell, ui primitives
│   │       ├── pages/        ← one file per docs section
│   │       └── index.css     ← design tokens (Tailwind v4 theme)
│   ├── api-server/           ← Express API server (separate artifact)
│   └── mockup-sandbox/       ← Vite canvas preview server
├── lib/                      ← shared workspace packages
│   ├── api-spec/             ← OpenAPI spec + Orval codegen
│   ├── api-client-react/     ← generated React Query hooks
│   ├── api-zod/              ← generated Zod schemas
│   └── db/                   ← Drizzle ORM schema + client
└── scripts/                  ← post-merge setup script
```

## Architecture decisions

- **Tailwind v4 CSS-first**: No `tailwind.config.js`. All theme tokens live in the `@theme inline {}` block in `src/index.css`. Custom shadow tokens (`--shadow-card`, `--shadow-float`, etc.) are applied via `style={{ boxShadow: "var(--shadow-...)" }}` or the `.shadow-card` CSS utility class since Tailwind v4 doesn't auto-expose CSS variables as utilities.
- **Warm off-white palette**: Background is `hsl(36 25% 98%)` (editorial off-white), not pure white. Sidebar uses `hsl(220 12% 96.5%)` for surface hierarchy.
- **Port configuration**: The design system runs on port 5000 (not the artifact's default 19423). Workflow uses `PORT=5000 BASE_PATH=/`.
- **Component cards**: Use `rounded-[14px]` throughout for a premium feel.
- **Pseudo-element nav indicator**: The active sidebar nav item uses a CSS `::before` pseudo-element via `.nav-item-active` class (not Tailwind utilities, since pseudo-element positioning requires absolute positioning defined in CSS).

## Pages

| Route | File | Description |
|-------|------|-------------|
| `/` | `home.tsx` | Hero + module overview cards |
| `/foundations` | `foundations.tsx` | Color, typography, spacing, elevation, motion, blur, grid |
| `/components` | `components.tsx` | Interactive component browser (18 components, live previews) |
| `/blockchain-components` | `blockchain-components.tsx` | Web3 UI primitives library (22 components) |
| `/patterns` | `patterns.tsx` | 4 full enterprise screen layouts |
| `/templates` | `templates.tsx` | 8 enterprise starter kit templates |
| `/tokens` | `tokens.tsx` | Full design token reference |
| `/icons` | `icons.tsx` | Lucide icon browser |
| `/playground` | `playground.tsx` | Interactive component sandbox |
| `/about` | `about.tsx` | Philosophy, inspiration, changelog |

## User preferences

- Typography (Inter typeface, font sizing) should not be changed.
- Do not redesign the overall architecture or navigation structure.
- Cards use `rounded-[14px]` — keep this consistent across new work.
