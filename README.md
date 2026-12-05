# B-Smart Landing Page (React + Tailwind)

Landing page for https://bebsmart.online — built with React 19, Vite and Tailwind CSS v4.

## Run it

```bash
npm install
npm run dev      # open http://localhost:5173
npm run build    # production files go to /dist
```

## Where to change things

- **Colors / font** → `src/index.css` (inside `@theme`). Main color is `--color-brand: #e3304b`.
- **Sign-in link, nav links, tabs, bullet points, steps, FAQ text** → `src/constants.js`
- **Sections** → `src/components/` (one file per section)
- **Shared button, logo, icons, post card** → `src/components/ui.jsx`
- **Photos** → `public/img/`. These are low-resolution placeholders cropped from the design mockup; replace them with high-resolution, licensed images (same file names) before launch. Product names, prices and user handles in the mockups are sample content.

All sign-in / join buttons go to `https://bebsmart.online/login` (set in `LOGIN_URL`).
