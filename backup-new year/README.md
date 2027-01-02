# Happy New Year, Monie

A full-screen, mobile-first New Year surprise for Monie, made by Abhi.
Built with React and Vite. All animations are plain CSS and canvas, so it stays light on phones.

## Run it

Needs Node.js 20.19+ or 22.12+. Run these from the main `ilumonie` folder.

```bash
npm install       # first time only
npm run dev       # open the link it prints
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site and reloads when you edit |
| `npm run dev -- --host` | Same, and lets a phone on your Wi-Fi open it |
| `npm run build` | Creates the finished site in `dist/` |
| `npm run preview` | Shows the finished `dist/` site locally |

To put it online, import this repo on Vercel. Leave **Root Directory** empty and choose the
**Vite** preset (build command `npm run build`, output `dist`). Every push to `main` then updates the site.

## What happens on the page

1. **Welcome:** a heart made of stars, with a live countdown to midnight inside it
2. **Photo story**, **2026 memories**, **Himachal**, then **Monie's own photo reel**
3. **Love letter** in an envelope, **reasons**, and **ten New Year promises** that light up when tapped
4. **2026 rolls into 2027:** each rocket pops open a wish
5. **Final surprise:** heart explosion, fireworks and the last photo

If the page is open at midnight on 1 January 2027, "It's 2027!" pops up with a big fireworks show.
After that, the welcome screen says "Happy New Year".

## Structure

```
ilumonie/
├── public/
│   ├── favicon.svg
│   └── chand-mera-dil.mp3
├── src/
│   ├── content/               EDIT HERE
│   │   ├── words.js             every word on the site
│   │   └── photos.js            every photo and caption
│   ├── images/                all the photos
│   ├── components/
│   │   ├── Sky.jsx              stars, hearts, rockets, fireworks
│   │   ├── Welcome.jsx          countdown + full-screen story
│   │   ├── Memories.jsx         2026, Himachal, Monie's reel
│   │   ├── LoveLetter.jsx       envelope + letter
│   │   ├── Reasons.jsx          reasons card deck
│   │   ├── Promises.jsx         ten promises to tap
│   │   ├── NewYear.jsx          2026 to 2027, rocket wishes
│   │   └── FinalSurprise.jsx    heart explosion + last photo
│   ├── App.jsx                page order, music, midnight popup
│   ├── App.css                all styling; colours at the top
│   └── main.jsx               starts React
├── index.html
├── package.json
└── vite.config.js
```

## Change things

- **Words:** edit `src/content/words.js`.
- **Add a photo:** save it as `src/images/photo21.jpeg`, then add a line to a list in `src/content/photos.js`:

  ```js
  photo('photo21', 'Your caption', 'What the photo shows'),
  ```

  Add `, wide` before the closing bracket for a landscape photo.
- **Song:** replace `public/chand-mera-dil.mp3`, keeping the same name.

## Good to know

- Phones block sound until a tap, so the music starts with the "Open your surprise" button.
- Phone photos can contain the GPS location where they were taken. Remove it before adding them here.
  The untouched originals live in `original-photos/`, which Git ignores.
- If a visitor's device has "reduce motion" on, the page shows everything without animation.
- `index.html` asks search engines not to list the site. Anyone with the link can still open it.
