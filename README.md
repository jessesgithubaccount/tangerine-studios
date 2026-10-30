# Tangerine Studios (React + Vite)

## Run it
```
npm install
npm run dev      # opens a live preview (usually http://localhost:5173)
npm run build    # makes the finished site in /dist
```

## Where things are
- `src/data/site.js`  – ALL your text, prices, contact details and photo paths. Edit here.
- `src/components/`   – one file per section of the page (Hero, About, Gallery, Services, Contact, Why, Footer…).
- `src/App.jsx`       – puts the sections together, in order.
- `src/index.css`     – all the styling (unchanged from your HTML file).
- `public/images/`    – your photos. Add new ones here and point to them in `site.js`, e.g. `/images/gallery/104.webp`.

## Note
`privacy.html` and `terms.html` are linked in the footer/form but were not in the upload.
Put those two files inside the `public/` folder and the links will work.
