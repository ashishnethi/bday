# A little universe for Nehu

A cinematic birthday site. One page, no backend, ready for Vercel.

## Run it

```bash
npm install
npm run dev
```

Open the local URL Vite prints. `npm run build` creates the production site in `dist`.

## Change the words

All of the writing lives in `src/data/birthdayContent.ts`.

## Add photographs, gifts, and music

- Photos: `public/assets/photos/01.jpg` through `08.jpg`
- Gifts: `public/assets/gifts/01.jpg` and `02.jpg`
- Music: `public/assets/music/ambient.mp3`

Until those files exist, the page draws its own frames and plays a soft original tone. Use music you have the right to share.

## Deploy on Vercel

1. Push this folder to a Git host, or import it in the Vercel dashboard.
2. Framework preset: Vite.
3. Build command: `npm run build`
4. Output directory: `dist`

The site is marked `noindex` so a public link is less likely to show up in search. Remove that meta tag in `index.html` if you want it indexed.
