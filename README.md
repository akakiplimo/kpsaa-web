# Kagongo Primary School Alumni Association — website

A single-page app built with **Vite + React + TypeScript**. No UI framework and no router
dependency: the styling is plain modern CSS and the router is ~100 lines in `src/router.tsx`.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build
npm run typecheck  # TypeScript check
```

Requires Node 20.19+ (or 22.12+).

## How the app is organised

```
index.html              fonts, meta tags, mount point
src/
  content.ts            ALL copy, links and image imports — edit content here
  router.tsx            section router (RouterProvider, RouteLink, useRouter)
  App.tsx               page composition
  components/           Header (nav + mobile menu), Stripes (the striped bar motif)
  sections/             one file per design panel
  styles/base.css       tokens, reset, shared primitives, header, menu, motion
  styles/sections.css   layout of each section
  assets/images/        images cropped from the design mockups
```

### Routing

The site is one continuous page; each nav item is a section with its own URL:

| URL             | Section                         |
| --------------- | ------------------------------- |
| `/`             | Hero                            |
| `/about`        | Once a student, Leadership, Sub-committees, Members, Scholarship Fund |
| `/get-involved` | Give back                       |
| `/events`       | Alumni events                   |
| `/news`         | News and stories                |
| `/contact`      | Message form + contact details  |

Deep links, back/forward and scroll position stay in sync. Because these are real paths,
the host must serve `index.html` for unknown paths (an "SPA fallback"). `public/_redirects`
does this on Netlify and Cloudflare Pages; on Vercel add a rewrite to `/index.html`.
If the host cannot do that (e.g. GitHub Pages), build with `VITE_ROUTER=hash npm run build`
to use `#/events` style URLs instead.

### Responsive approach

The design mockups are desktop only (1366px). The smaller layouts follow these rules:

- **Fluid first.** Type, spacing and the stripe motif scale with `clamp()` from a 320px phone
  to the desktop design, so breakpoints are only used when the layout itself must change.
- **Mobile-first CSS.** Base rules are the phone layout; `min-width` queries add columns.
- **Navigation.** Below 1088px the nav becomes a full-screen menu (a native `<dialog>`, so
  focus trapping and Esc work without extra code). The header turns into a compact sticky
  bar once you scroll, on every screen size.
- **Hero and contact columns.** The wide red/green column becomes a slim band on phones so
  the motif survives without taking the space the title needs.
- **Cards.** Events and news become swipeable scroll-snap rails on phones (the next card
  peeks in from the edge); leadership cards use a container query to size themselves.
- **Touch and accessibility.** 48px tap targets, 16px form text (no iOS zoom), safe-area
  insets for notched phones, `svh`/`dvh` viewport units, visible focus rings, a skip link,
  reduced-motion support, and hover effects only on devices that can hover.

### Things to replace before launch

Everything below lives in `src/content.ts`:

- Placeholder copy carried over from the mockups (the "gaming PCs" paragraphs, three of the
  four leadership names).
- Address, phone, email and social links (`href` is empty, so the handles are not links yet).
- `site.formEndpoint`: with it empty, the contact form opens the visitor's email app with the
  message filled in. Set it to a form backend URL to send messages directly.
- The logo (`logo.webp`, plus `public/favicon.png` and `apple-touch-icon.png`) was cropped from a
  WhatsApp JPEG, so it is low resolution. Replace it with the original artwork when you have it.
- Images in `src/assets/images/` are crops from the mockup PNGs (the hero and footer
  backgrounds are slightly soft). Swap in the original photos using the same file names.
