# Compilage Website

Official website for Compilage, a software organization focused on building apps, tools, and privacy-first software products from India.

The site is built as a responsive React single-page application using Vite. It includes organization information, product highlights, contact details, and a featured product section for Byte Password Manager.

## Features

- Responsive layout for phones, tablets, and desktops
- Compilage branding with SVG logo and favicon
- Product showcase for Byte Password Manager
- Local product media assets bundled through Vite
- Smooth in-page navigation
- Contact form UI and organization links
- Production build support for Vercel and other static hosts

## Tech Stack

- React 19
- Vite 8
- JavaScript
- CSS
- Tailwind CSS CDN utilities
- Font Awesome icons

## Project Structure

```txt
compilage-website/
+-- public/
|   +-- compilage_logo.svg
+-- src/
|   +-- assets/
|   |   +-- feature_graphic.png
|   +-- App.jsx
|   +-- App.css
|   +-- index.css
|   +-- main.jsx
+-- index.html
+-- package.json
+-- vite.config.js
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run lint checks:

```bash
npm run lint
```

## Deployment

This project is ready to deploy on Vercel.

Use these Vercel settings:

```txt
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
Root Directory: project root
```

The root directory should be the folder that contains `package.json`, `index.html`, `src/`, `public/`, and `vite.config.js`.

## Notes

- Do not use `src/` as the Vercel root directory.
- `dist/`, `node_modules/`, and log files should not be committed.
- Keep private or local-only files listed in `.gitignore`.

## Contact

- Website: https://compilage.com
- GitHub: https://github.com/compilage
- Email: compilage.dev@gmail.com
