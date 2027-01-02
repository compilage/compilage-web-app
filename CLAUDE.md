# Compilage website

Marketing site for Compilage, a software design company in India, and its projects: Bynox (Android password manager) and Som (offline personal assistant for Android, in progress). React, TypeScript, Vite and Motion. See `README.md` for commands, the file map and how to reroute the track.

## Working rules

- Start a new branch from `main` for each change. Do not merge to `main` until the owner says so: `main` deploys to production on Vercel. Every pushed branch gets a Vercel preview.
- If something is unclear, stop and ask. Do not assume.
- Do not invent product claims. Facts come from the existing page text.
- Keep the existing `.gitignore`. It keeps `.env.local`, `SUPABASE_SETUP.md` and logs out of Git.

## Design decisions

- **Concept:** the three lines leaving the logo's C become one continuous track that draws itself on scroll and ends in something meaningful on each page (video series, roadmap, principles, links, the send button).
- **Seven pages:** Home, Bynox, About, Contact, Start (`/start`, the project query form), Privacy (`/privacy`) and Terms (`/terms`). Each has its own HTML entry with its title and description; navigation between them is client-side (`src/nav.tsx`, `src/App.tsx`).
- **Call Compilage a company**, never an "independent software maker". Call the work "our projects", not "what we make".
- **Home is about the company.** "Our projects" lists exactly two projects, Bynox Ecosystem and Som, each with a short detail. Password Manager and Authenticator are sub-projects of Bynox: named on Home, detailed on the Bynox page.
- **Colour:** violet and blue, with teal reserved for Bynox. Light and dark themes; the site follows the device until the visitor uses the header button.
- **Glass:** only the header, the company section on Home and the Bynox page. Everything else stays solid. Use the `.glass` class, which has no live blur. Only the header and the Bynox shield use `backdrop-filter`; the cards on Home paint their frost and streak (`src/parts/Cards.tsx`), because live blur and inset shadows there dropped frames.
- **Type:** Funnel Display for headings, Funnel Sans for text, self-hosted.
- **On the Bynox page the track stops at Password Manager.** Only a dotted line reaches Authenticator, because it is planned, not released.
- The phone with feature tabs and the "See it at work" panels are illustrations with sample data and are captioned that way. "Inside the app" shows drawings of the real screens with sample data, in the order Dashboard, Language, Autofill, Theme, and is captioned that way. They are drawn in `src/parts/AppScreens.tsx`, follow the site's theme and move once, when in view. The pictures in `public/app-screens/` are only for the Markdown copies; their source is `mockups/bynox-screens.html`. Do not publish real screenshots: they show the owner's own vault.
- **Project queries go to the Supabase `enquiries` table** (`src/enquiries.ts`), using `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. The key may only add rows, never read them. If sending fails, the page must say so and offer email.

- **AI agents:** `public/llms.txt` is written by hand; keep it true when facts or pages change. `plain.ts` builds the Markdown and `<noscript>` copies from the pages. Text that shows only after a click must also be shown when the `Whole` context is true, or the copies will miss it.
- **Privacy policy and terms:** every statement was checked against the code, the Bynox app or the owner. Do not say that Bynox collects no data: it sends crash reports and purchase checks. If this site or the app starts collecting something new, update the policy and its date.

## Motion rules

- Import from `motion/react`, never `framer-motion`.
- Looping or auto-advancing motion must stop when `useStill().still` is true (pause button or reduced motion).
- With reduced motion, the track is shown complete and page and theme changes are instant.

## Gotchas

- Pass `animate()` a real array of elements. An `HTMLCollection` throws.
- On SVG elements, set the rotation centre with `originX` / `originY`. Motion ignores `transformOrigin` there.
- Do not use `whileInView` on an element that starts fully hidden by `clip-path`; it never counts as in view. Observe its parent.
- Colours that change with the theme must be CSS variables, with a value in both `:root` and `:root[data-theme="dark"]`.
- The script in the head of each HTML file sets the theme before first paint. Keep all seven copies the same, and keep its bar colours in step with `BAR` in `src/theme.tsx`.
- The track is drawn in short pieces (`Stroke` in `src/Track.tsx`) so scrolling repaints little. Do not merge them into one path, and do not read page sizes inside scroll handlers.
- Analytics scripts (`/_vercel/...`) return 404 locally. That is expected.

## Checking changes

There is no test suite in the repository. Run `npm run build` (it type-checks), then look at all seven pages at desktop and phone widths, in both themes, and with reduced motion. So far the site has only been tested in Chrome.

## Local notes

Open questions for the owner are in `docs-local/claude_questions_local.md`. That folder is ignored by Git, so it may not exist in a fresh clone. Do not copy its contents into tracked files.
