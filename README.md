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
| `src/pages/` | The seven pages and their text |
| `src/pages.ts` | The list of pages |
| `src/site.ts` | Email, YouTube, GitHub and Google Play links |
| `src/enquiries.ts` | Sends project queries to Supabase |
| `src/styles.css` | All styles. Colours and lane sizes are the variables at the top |
| `src/Track.tsx`, `src/route.ts` | The three lanes that follow the page |
| `src/parts/` | Logo, principles, Bynox shield, phone scenes, app screens, project list |
| `src/assets/fonts/` | The Bynox app's fonts, used only in its drawn screens |
| `public/app-screens/` | Pictures of the app screens for the Markdown copies, exported from `mockups/bynox-screens.html` |
| `*.html` | One entry per page, with its title and description |

## Project queries

The form at `/start` adds a row to the Supabase table `enquiries` (`kind`, `name`, `email`, `message`).
Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env.local` and in Vercel, then rebuild.
Without them, or if Supabase is unreachable, the form offers email instead.

## AI agents and visitors without JavaScript

`public/llms.txt` describes the site for AI agents. Edit it by hand when the company, its projects or its pages change.
`npm run build` also makes a plain copy of every page from its real text (`plain.ts`): a Markdown file such as
`/bynox.md`, and a `<noscript>` block in the page's HTML. Nothing needs updating by hand there.

## Privacy policy and terms

The text is in `src/pages/Privacy.tsx` and `src/pages/Terms.tsx`. Update it, and the date in it, whenever the
website or a Bynox app changes what it collects or which companies handle the data.
Project queries must be deleted by hand in Supabase within 12 months, as the policy promises.

## Dark mode

The site follows the visitor's device until they use the sun/moon button, which is then remembered.
Dark colours are the `:root[data-theme="dark"]` block in `src/styles.css`.

## Changing the track

Place `<Way className="left" />` or `<Way className="right" />` where the lanes should cross the page.
They drop to that height, then run across to that side. `data-start` marks where they begin, and
`data-end` (three of them) or `data-stop` marks where they finish. Give each full-width section a
`data-tone` (`light`, `company`, `teal` or `bynox`) to set the lane colours over it.

The phone scenes are illustrations with sample data. So are the screens under "Inside the app",
which copy the real app and follow the site's theme. To change one, edit `src/parts/AppScreens.tsx`. Then edit
`mockups/bynox-screens.html` too and export it as WebP, 800px wide, for the Markdown copies.
