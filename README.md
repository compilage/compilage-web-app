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
| `src/enquiries.ts` | Saves project queries, for now in the visitor's browser |
| `src/styles.css` | All styles. Colours and lane sizes are the variables at the top |
| `src/Track.tsx`, `src/route.ts` | The three lanes that follow the page |
| `src/parts/` | Logo, principles, Bynox shield, phone scenes, app screenshots, project list |
| `src/assets/bynox/` | App screenshots, resized only |
| `*.html` | One entry per page, with its title and description |

## Dark mode

The site follows the visitor's device until they use the sun/moon button, which is then remembered.
Dark colours are the `:root[data-theme="dark"]` block in `src/styles.css`.

## Changing the track

Place `<Way className="left" />` or `<Way className="right" />` where the lanes should cross the page.
They drop to that height, then run across to that side. `data-start` marks where they begin, and
`data-end` (three of them) or `data-stop` marks where they finish. Give each full-width section a
`data-tone` (`light`, `company`, `teal` or `bynox`) to set the lane colours over it.

The phone scenes are illustrations with sample data. The screens under "Inside the app" are real screenshots.
