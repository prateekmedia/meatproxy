# AGENTS.md

## Where to Look First

- Start with `README.md` for the overview, commands, architecture, and project layout.
- App frontend lives in `src/`, the private game engine lives in `src/game/engine.ts`, dataset packing lives in `scripts/pack-specimens.mjs`, and the blind research corpus lives in `research/`.

## Key Rules

- **Never edit `dist/` directly:** Edit source files and rebuild with `npm run build`.
- **No em-dashes and no trailing semicolons in app code:** Never use `—` anywhere in `src/`, `scripts/`, `index.html`, or `vite.config.ts`. Omit trailing semicolons in TypeScript and JavaScript files.
- **Anti-peek invariant (GitHub Pages static hosting):** Never serve plain-text JSON with answers under `public/`. Always pack pairs into the masked binary blob `public/data/specimens.bin` via `scripts/pack-specimens.mjs`, keep decoded pairs and `aiSide` strictly inside the private module closure in `src/game/engine.ts`, never expose answer attributes in the DOM or React state before a pick is submitted, and never store scores in `localStorage`.
- **GitHub Pages compatibility:** Keep `base: './'` in `vite.config.ts` and hash-based routing (`#/play/...`, `#/results/...`) so the app works from any repository subpath without server rewrites.
- **Brand & color semantics:** **Meat Proxy** (AI code) is always **red** and **Human Code** (pre-2022 OSS) is always **purple**. Dark mode is the default theme; Light mode triggers the flashbang easter egg.
- **Keep `research/` blind and untouched by app logic:** `research/prompts/` must stay bare-context with zero repo or commit provenance leakage.
- **Prefer self-explanatory code over comments:** Avoid tautological comments that restate the code; only comment non-obvious invariants or workarounds.
- **Separate logical groups with blank lines:** Use blank lines like visual paragraphs to mark where one logical step ends and the next begins.
- **Order modules top-down (public-first):** Place exported functions above private helpers, and order helpers in stepdown order after their callers.
- **Keep files focused:** Split into clean modules rather than letting a single file grow unwieldy.
- **Avoid unnecessary abstractions:** Don't add pass-through layers; extract helpers only where it genuinely simplifies control flow.
- **Polish all user-facing copy:** Keep `package.json` metadata, HTML meta tags, README feature lists, buttons, and loading/error states clear, accurate, and player-facing with no sloppy or leftover technical jargon.
- **Keep code and docs conventional and non-redundant:** Follow standard idioms and never keep duplicated code, comments, or documentation.

## Verification Checklist

Run before finishing any code change:

```bash
npm run build
```
