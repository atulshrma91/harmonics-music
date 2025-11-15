# Harmonics Music

A modern music listening web app built with the latest Next.js, TypeScript, and Tailwind CSS.

## Requirements

- Node `20.12.0` (recommended) or newer. Use `nvm use` to switch if you have `nvm`.
- npm (comes with Node)

An `.nvmrc` file is included to help align your local Node version.

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Project Structure

- `src/app/page.tsx` – Home page listing tracks with filters and cards.
- `src/app/tracks/[id]/page.tsx` – Track detail page with audio player.
- `src/components/*` – UI components (Navbar, Footer, MusicCard, MusicFilters, PlayerBar).
- `src/data/music.ts` – Sample track data.
- `next.config.ts` – Remote image domains for Unsplash/Picsum.

## Features

- Responsive track grid with cover images and metadata.
- Client-side search and filters by genre, favorites, and max duration.
- Favorite badge and quick navigation.
- Track detail page with hero cover, metadata, and audio player.
- Inter font via `next/font` for modern typography.

## Scripts

- `npm run dev` – Start local development server.
- `npm run build` – Build for production.
- `npm start` – Run the production build.

## Deployment

Deploy anywhere that supports Node. For Vercel, connect the repo and it will auto-detect Next.js.

## Notes

- External images are optimized via Next/Image. Domains configured in `next.config.ts`.
- This project uses TypeScript and the App Router (`src/app`).
- Requires Node `20.12.0` (see `.nvmrc`). If you use `nvm`: `nvm install 20.12.0 && nvm use`.
