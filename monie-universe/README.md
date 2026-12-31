# Monie's Universe

A full-screen, mobile-first love story website for Monie, made by Abhi.
Built with React and Vite. All animations are plain CSS and canvas, so it stays light on phones.

## Run it

Needs Node.js 20.19+ or 22.12+.

```bash
cd monie-universe
npm install       # first time only
npm run dev       # open the link it prints
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site and reloads when you edit |
| `npm run dev -- --host` | Same, and lets a phone on your Wi-Fi open it |
| `npm run build` | Creates the finished site in `dist/` |
| `npm run preview` | Shows the finished `dist/` site locally |

To put it online, upload `dist/` to any static host. On Vercel or Netlify, set the
root directory to `monie-universe`, the build command to `npm run build` and the output to `dist`.

## Structure

```
monie-universe/
├── public/
│   ├── images/              photo1.jpeg ... photo7.jpeg
│   ├── favicon.svg
│   └── music.mp3
├── src/
│   ├── components/
│   │   ├── Welcome.jsx        Welcome + Our story
│   │   ├── Memories.jsx       2026 memories + Himachal trip
│   │   ├── LoveLetter.jsx     Envelope + letter
│   │   ├── Reasons.jsx        Why Abhi loves Monie + 2027
│   │   └── FinalSurprise.jsx  Heart explosion + last photo
│   ├── App.jsx                Page order, music, stars, hearts, sparkles
│   ├── App.css                All styling and colours
│   └── main.jsx               Starts React
├── index.html
├── package.json
└── vite.config.js
```

## Change the content

The words sit at the top of each component file.

| To change | Edit |
| --- | --- |
| Story lines | `STORY` in `Welcome.jsx` |
| Photos and captions | `MEMORIES` and `HIMACHAL` in `Memories.jsx` |
| The letter | `LETTER` in `LoveLetter.jsx` (one line = one paragraph) |
| Reasons, 2027 promises | `REASONS` and `PROMISES` in `Reasons.jsx` |
| Final message and photo | `FinalSurprise.jsx` |
| Song | Replace `public/music.mp3` |
| Colours | `:root` at the top of `App.css` |

**Add a photo:** save it as `public/images/photo8.jpeg`, then add a line to `MEMORIES` or `HIMACHAL`:

```js
{ photo: 'photo8', alt: 'What the photo shows', caption: 'Your caption' },
```

Add `wide: true` for a landscape photo.

## Good to know

- Phones block sound until a tap, so the music starts with the "Step inside" button.
- If a visitor's device has "reduce motion" on, the page shows everything without animation.
- `index.html` asks search engines not to list the site. Anyone with the link can still open it.
