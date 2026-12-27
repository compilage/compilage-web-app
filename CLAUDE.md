# Compilage website

Marketing site for Compilage, an independent software maker in India, and its Android password manager, Bynox. React, TypeScript, Vite and Motion. See `README.md` for commands, the file map and how to reroute the track.

## Working rules

- Work on the `redesign-with-motion` branch. Do not merge to `main` until the owner says so: `main` deploys to production on Vercel. Every pushed branch gets a Vercel preview.
- If something is unclear, stop and ask. Do not assume.
- Do not invent product claims. Facts come from the existing page text.
- Keep the existing `.gitignore`. It keeps `.env.local`, `SUPABASE_SETUP.md` and logs out of Git.

## Design decisions

- **Concept:** the three lines leaving the logo's C become one continuous track that draws itself on scroll and ends in something meaningful on each page (video series, roadmap, principles, links).
- **Four pages:** Home, Bynox, About, Contact. Each has its own HTML entry with its title and description; navigation between them is client-side (`src/nav.tsx`, `src/App.tsx`).
- **Colour:** solid violet and blue, with teal reserved for Bynox. Light and dark themes; the site follows the device until the visitor uses the header button.
- **Type:** Funnel Display for headings, Funnel Sans for text, self-hosted.
- **On the Bynox page the track stops at Password Manager.** Only a dotted line reaches Authenticator, because it is planned, not released.
- Phone screens are illustrations with sample data and are captioned that way.

## Motion rules

- Import from `motion/react`, never `framer-motion`.
- Looping or auto-advancing motion must stop when `useStill().still` is true (pause button or reduced motion).
- With reduced motion, the track is shown complete and page and theme changes are instant.

## Gotchas

- Pass `animate()` a real array of elements. An `HTMLCollection` throws.
- On SVG elements, set the rotation centre with `originX` / `originY`. Motion ignores `transformOrigin` there.
- Do not use `whileInView` on an element that starts fully hidden by `clip-path`; it never counts as in view. Observe its parent.
- Colours that change with the theme must be CSS variables, with a value in both `:root` and `:root[data-theme="dark"]`.
- The script in the head of each HTML file sets the theme before first paint. Keep all four copies the same, and keep its bar colours in step with `BAR` in `src/theme.tsx`.
- Analytics scripts (`/_vercel/...`) return 404 locally. That is expected.

## Checking changes

There is no test suite in the repository. Run `npm run build` (it type-checks), then look at all four pages at desktop and phone widths, in both themes, and with reduced motion. So far the site has only been tested in Chrome.

## Local notes

Open questions for the owner are in `docs-local/claude_questions_local.md`. That folder is ignored by Git, so it may not exist in a fresh clone. Do not copy its contents into tracked files.
