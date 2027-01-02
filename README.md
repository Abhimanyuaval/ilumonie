# The Monie Experience

A romantic, playful love game made by Abhie for Monie. It is a mobile-first React and Vite single-page site with a photo story, eight interactive chapters, animated canvas fireworks, and a personal ending.

## Run it

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the local site |
| `npm run dev -- --host` | Lets a phone on the same Wi-Fi open it |
| `npm run build` | Builds the production site into `dist/` |
| `npm run preview` | Serves the production build locally |

## Personalize it

- Edit the opening, game prompts, letters, and finale in `src/content/words.js`.
- Edit the photo choices, captions, and accessible descriptions in `src/content/photos.js`.
- Put public, processed JPEGs in `src/images/`. The originals folder is ignored by Git because originals may contain location metadata.
- Replace `public/chand-mera-dil.mp3` to change the music, keeping its filename.

## Site map

1. Personal welcome and animated memory collage
2. Photo memories
3. Our Love Story Quiz
4. The Love Puzzle, a matching game
5. Choose Our Next Adventure
6. How Well Do You Know Abhie?
7. Your Comfort Zone
8. Decode My Heart
9. Letters From Abhie
10. One Question That Matters and the finale

The experience stays on one page. Game progress is held in React state for the current visit and is not sent to a server.

## Backup

`backup-new year/` contains the complete previous site snapshot: its source, content, photos, public assets, and project configuration as they stood before the redesign.

## Deployment

Import the repository into Vercel with the Vite preset, `npm run build` as the build command, and `dist` as the output directory. The `noindex` setting in `index.html` discourages search engines; it does not make a deployed site private.
