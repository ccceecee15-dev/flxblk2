# FLEXBLOK Design System

An enterprise-grade design system documentation site for the FLEXBLOK blockchain-identity platform.

## Quick start

The app lives inside `Attached-Assets/`. The "Start application" workflow runs it automatically on port 5000.

To run manually:
```
cd Attached-Assets && PORT=5000 BASE_PATH=/ pnpm --filter @workspace/flexblok-ds run dev
```

## Project layout

```
Attached-Assets/    ← monorepo root (pnpm workspaces)
├── artifacts/
│   ├── flexblok-ds/     ← design system app (main)
│   ├── api-server/      ← Express API (separate artifact)
│   └── mockup-sandbox/  ← canvas component preview server
├── lib/                 ← shared TS packages (api-spec, db, etc.)
└── scripts/             ← post-merge automation
```

See `Attached-Assets/replit.md` for the full architecture reference.

## User preferences

- Keep Inter typeface and existing font sizing.
- Do not redesign the navigation structure or overall architecture.
