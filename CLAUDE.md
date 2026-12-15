# Kagongo Alumni website — notes for Claude Code

Vite + React 19 + TypeScript single-page app. See README.md for structure and commands.

## Commands

- `npm run dev` — dev server
- `npm run build` — production build
- `npm run typecheck` — run after every change to `.ts`/`.tsx` files

## Conventions

- **Content lives in `src/content.ts`.** Components never hard-code copy, links or image paths.
- **No new dependencies without asking.** Routing is `src/router.tsx`; styling is plain CSS.
- **CSS is mobile-first** with fluid `clamp()` sizing. Use the tokens in `styles/base.css`
  (`--gutter`, `--step-*`, `--col-w`, colours) instead of new fixed pixel values, and add
  `min-width` queries only when the layout has to change. Use logical properties
  (`padding-inline`, `inset-block-start`, …) as the existing code does.
- **Sections:** a section that is a nav target gets `data-route="<id>"`; every section gets
  `data-section="<id>"` so scroll-spy can mark the active nav item. Route ids are defined in
  `routes` in `content.ts`.
- **Design source:** the desktop design is the three 1366px PNG mockups in the parent folder
  (`About Us.png`, `Get Involved.png`, `Contact.png`). Desktop should match them; there is no
  mobile mockup, so smaller layouts follow the rules in README.md.
- Keep it accessible: real links/buttons, alt text, visible focus, reduced-motion respected.
