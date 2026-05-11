# မေတ္တာသုတ် Journey Calendar

A beautiful, static Next.js web app for tracking the 13-day Metta Sutta (Loving-kindness) meditation journey. Features daily task tracking, today/tomorrow/previous day navigation, and a polished UI with Myanmar language support.

## Features

- **Daily Task View**: See exactly what to practice each day
- **Today Highlight**: Automatically highlights today's practice based on your start date
- **Prev/Next Navigation**: Easily check yesterday's or tomorrow's tasks
- **Start Date Picker**: Flexible start date — begin your journey any day
- **Progress Tracking**: Completed days are marked as you progress
- **Myanmar Font Support**: Uses Noto Sans Myanmar for beautiful Burmese text rendering
- **Static Export**: Ready to deploy on any static hosting platform

## Getting Started

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Building for Production

This project is configured for static export:

```bash
npm run build
```

The static files will be generated in the `dist/` directory.

## Project Structure

- `app/data/routine.ts` — All 13 days of meditation routine data
- `app/components/DayCard.tsx` — Day card grid component
- `app/components/DayDetail.tsx` — Detailed day modal component
- `app/page.tsx` — Main calendar page

## Editing Routine Data

To update the descriptions or tasks for any day, edit `app/data/routine.ts` and rebuild.

## Deploy

You can deploy the `dist/` folder to any static hosting service such as:

- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages
- Any web server
