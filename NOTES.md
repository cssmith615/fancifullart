# Fancifull Art — Project Notes

## Status: BUILD COMPLETE · AWAITING GITHUB SETUP

## Stack
- Vite + React 18 + TypeScript
- Single-page app, state-based routing (no react-router)
- CSS: custom design system in `src/styles.css` (paper/ink/red/blue-pencil)
- Fonts: Google Fonts (Anton, Caveat, DM Sans, JetBrains Mono)

## Pages
| Page | File | Notes |
|---|---|---|
| Home | `src/pages/HomePage.tsx` | Hero, con banner, featured grid, artist note, newsletter |
| Shop | `src/pages/ShopPage.tsx` | Filter sidebar, grid/board view, ShopCard |
| Detail | `src/pages/DetailPage.tsx` | Artwork detail, tabs, purchase box, related |
| About | `src/pages/AboutPage.tsx` | Bio, influences, timeline, studio, CTA |
| Conventions | `src/pages/ConventionsPage.tsx` | Tour sheet, con cards, logistics |
| Contact | `src/pages/ContactPage.tsx` | 3-step commission form → Formspree |

## Pending (owner to complete)

### Square
- Create payment links in Square Dashboard for each print/sketch
- Add `squareUrl: 'https://square.link/u/...'` to each item in `src/data/catalog.ts`
- Multi-item checkout: currently opens each item's link in sequence

### Commission form (Formspree)
- Sign up free at https://formspree.io
- Create a form, copy the endpoint
- Replace `YOUR_FORM_ID` in `src/pages/ContactPage.tsx:10`
- Fallback: if Formspree fails, form opens a `mailto:` draft to `fancifullart@hotmail.com`

### Artwork images
- Add image files to `public/images/` (jpg/webp recommended)
- Set `imageSrc: 'images/splash-01.jpg'` on the artwork in `src/data/catalog.ts`
- PlaceholderArt automatically shows the image when `imageSrc` is set

### Artist photos / studio shots
- Same pattern: `imageSrc` prop on any `<PlaceholderArt>` component
- Key spots: artist portrait (AboutPage ~line 17), studio shots (~line 156)

### Social links
- Instagram: `@fancifullart` — hardcoded in Footer + Contact
- Update if the handle changes

### GitHub deploy
- When GitHub is decided: `vite.config.ts` has `base: '/'`
- For a project page (not user root): change `base: '/fancifulart/'`
- Add `.github/workflows/deploy.yml` for GitHub Actions deploy

## Run locally
```
cd fancifulart
npm install
npm run dev     # http://localhost:5173
npm run build   # production build → dist/
```
