# CleverIntent Website (React + Vite)

CleverIntent marketing website built with React, Vite, and React Router.

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

Deploy the generated `dist/` directory to any static host with SPA fallback enabled (Netlify, Vercel, Cloudflare Pages, etc.). `public/_redirects` is included for Netlify/Cloudflare Pages route fallback.

## Project Structure

- `public/assets/` — Brand icons, OG image, and team portraits (`team/`)
- `src/data/` — Centralized copy and configuration (`site.js`, `home.js`, `education.js`, `realEstate.js`)
- `src/components/` — Reusable layout, navigation, illustrations, modals, and form components
- `src/pages/` — `HomePage`, `EducationPage`, and `RealEstatePage`
- `src/styles/` — Design tokens (`tokens.css`) and global responsive styles (`global.css`)

## Configuration

- **WhatsApp Demo Number:** Update `whatsappNumber` in `src/data/site.js`.
- **Testimonials:** Update placeholder entries in `src/data/home.js`, `src/data/education.js`, and `src/data/realEstate.js` (supports `youtubeId` or `mp4` for video, `src` for customer photos, and `isPlaceholder: false`).
