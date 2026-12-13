# PradeepNath1 Portfolio

A responsive computer-engineering portfolio built with React, Vite, Three.js / React Three Fiber, Framer Motion and Lucide React.

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- Git (optional, for version control)

Check versions:

```bash
node -v
npm -v
```

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Personalize before publishing

Edit `src/data.js`:

- Update `profile.email`, `profile.location`, `profile.github`, `profile.linkedin`.
- Replace the sample project URLs with real repositories and live demos.
- Keep project status accurate (prototype / in development / completed).
- Add only skills and achievements you can confidently demonstrate.
- Put your own portrait at `public/profile.jpg` and update `profile.avatar` to `/profile.jpg` if desired.

The contact form opens the visitor's email application using a `mailto:` link. It does not store submissions. For a hosted form, connect a trusted form service or your own backend.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Sign in at https://vercel.com and import the repository.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

Vercel normally detects Vite automatically.

## Deploy to GitHub Pages

For a repository named `PradeepNath1`, set `base: '/PradeepNath1/'` in `vite.config.js`, then install `gh-pages` and add deployment scripts, or use the official GitHub Pages Vite workflow. If using a custom domain or a user-site repository (`username.github.io`), use `/` as the base path.

## Folder structure

```text
PradeepNath1-Portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Scene3D.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data.js
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── vite.config.js
```
