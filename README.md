# Compilage website

React, Vite and [Motion](https://motion.dev). Builds to static files.

```
npm install
npm run dev       # work on it
npm run build     # type-check and write dist/
npm run preview   # serve dist/
```

| File | What it holds |
|---|---|
| `src/pages/` | The five pages and their text |
| `src/site.ts` | Email, YouTube, GitHub and Google Play links |
| `src/enquiries.ts` | Sends project queries to Supabase |
| `src/styles.css` | All styles. Colours and lane sizes are the variables at the top |
| `src/Track.tsx`, `src/route.ts` | The three lanes that follow the page |
| `src/parts/` | Logo, principles, Bynox shield, phone scenes, app screens, project list |
| `src/assets/bynox/` | App screen mock-ups, exported from `mockups/bynox-screens.html` |
| `*.html` | One entry per page, with its title and description |

## Project queries

The form at `/start` adds a row to the Supabase table `enquiries` (`kind`, `name`, `email`, `message`).
Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env.local` and in Vercel, then rebuild.
Without them, or if Supabase is unreachable, the form offers email instead.

## Dark mode

The site follows the visitor's device until they use the sun/moon button, which is then remembered.
Dark colours are the `:root[data-theme="dark"]` block in `src/styles.css`.

## Changing the track

Place `<Way className="left" />` or `<Way className="right" />` where the lanes should cross the page.
They drop to that height, then run across to that side. `data-start` marks where they begin, and
`data-end` (three of them) or `data-stop` marks where they finish. Give each full-width section a
`data-tone` (`light`, `company`, `teal` or `bynox`) to set the lane colours over it.

The phone scenes are illustrations with sample data. So are the screens under "Inside the app",
which copy the real app. To change one, edit `mockups/bynox-screens.html` and export it as WebP, 800px wide.
