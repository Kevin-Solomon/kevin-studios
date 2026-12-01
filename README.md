# Kevin Solomon portfolio

One-page studio site showcasing client work (Friendly Realtors, Aqualam). Next.js 16, React 19, TypeScript, plain CSS.

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build
```

## Where things live

| What | Where |
| --- | --- |
| Client projects (copy, stack, stats, screenshots per tab) | `lib/projects.ts` |
| Name, email, GitHub, nav links | `lib/site.ts` |
| FAQ | `lib/faq.ts` |
| Page sections | `components/` (one file per section) |
| Hero mountain photo and hover effect | `components/HeroCanvas.tsx` |
| Styles | `app/globals.css` |
| Screenshots and client logos | `public/work`, `public/logos` |

## Adding a project

1. Capture screenshots of the live site (desktop 1440x900, phone 390x844 at 2x) into `public/work` as `.webp`.
2. Put a square logo (128px PNG) in `public/logos`.
3. Add an entry to `PROJECTS` in `lib/projects.ts`. It appears in the hero client row and the Work section.
