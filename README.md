# Youssef Ibrahem — Portfolio

React 18 + Vite 5. No UI libraries — all animations are hand-written (Canvas 2D, SVG, CSS, IntersectionObserver).

## Run
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build -> dist/
npm run preview   # serve the build
```

## Edit content
All text, projects, stats, experience and skills live in **`src/data/content.js`**.
Images live in `public/assets/`.

## Structure
```
src/
├── main.jsx               entry
├── App.jsx                page layout
├── styles.css             all styles (colour tokens at the top)
├── data/content.js        ← edit your content here
└── components/
    ├── ui.jsx             Reveal, useInView, icons, shared bits
    ├── Background.jsx     noise, blobs, cursor glow
    ├── Nav.jsx            sticky nav + mobile menu + active section
    ├── Hero.jsx           typed roles, animated counters
    ├── NeuralCanvas.jsx   interactive neural-network canvas
    ├── Marquee.jsx
    ├── About.jsx
    ├── Work.jsx           featured projects, filters, grid
    ├── ModelRace.jsx      animated 13-model chart
    ├── ProjectCard.jsx    card with spotlight + 3D tilt
    ├── ProjectArt.jsx     generative SVG thumbnails
    ├── Process.jsx
    ├── Experience.jsx
    ├── Skills.jsx
    └── Contact.jsx
```

## Deploy
- **Vercel / Netlify:** import the repo — framework "Vite", build `npm run build`, output `dist`.
- **GitHub Pages:** `npm run build` and publish the `dist/` folder (`base: './'` is already set).
