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
- **Sign-in link, nav links, features, steps, FAQ text** → `src/constants.js`
- **Sections** → `src/components/` (one file per section)
- **Shared button, logo, section heading** → `src/components/ui.jsx`

All sign-in / join buttons go to `https://bebsmart.online/login` (set in `LOGIN_URL`).
