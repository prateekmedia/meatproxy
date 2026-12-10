<div align="center">
  <img src="public/favicon.svg" width="84" height="84" alt="meatproxy logo" />
  <h1>meatproxy</h1>
  <p>Spot the AI code in a side-by-side diff. Pre-2022 open-source commits vs. AI models writing the same function.</p>
  <p>
    <a href="#features">Features</a> &bull;
    <a href="#getting-started">Getting Started</a> &bull;
    <a href="#deployment">Deployment</a> &bull;
    <a href="#dataset">Dataset</a> &bull;
    <a href="#license">License</a>
  </p>
  <br />
  <img src="public/og-image.png" width="720" alt="meatproxy preview" />
</div>

## Features

- Side-by-side code comparison pitting real pre-2022 open-source commits against AI implementations of the same function
- Synchronized scrolling, line-by-line diff highlights, keyboard shortcuts (`1` / `2` / arrow keys), and fast auto-advance between rounds
- Full provenance reveal after every pick showing the real repository, commit date, license, and AI model
- Tactile sound effects for stamps, streaks, and final fanfare (with one-click mute)
- Screenshot-ready final scorecard with rank titles, color run strip, total time, best streak, and one-click shareable results
- Dark mode by default, plus a Light mode flashbang easter egg
- Runs 100% in your browser with no login or sign-up required

## Getting Started

Requires **Node.js 18+**.

```bash
npm install
npm run dev
```

Packs `public/data/specimens.bin` from `research/` and starts Vite at `http://127.0.0.1:5173/`.

## Deployment

### GitHub Pages

```bash
npm run build
```

Deploy the generated `dist/` folder directly to GitHub Pages (via GitHub Actions or `gh-pages`). Because `vite.config.ts` uses `base: './'` and hash routing (`#/play/mix`, `#/results/mix`), it works cleanly on both custom domains and `https://<user>.github.io/<repo>/` subpaths with no server configuration.

<details id="development">
<summary>Development &amp; Project Layout</summary>

### Commands

```bash
npm run pack      # Pack research/ into public/data/specimens.bin
npm run dev       # Pack specimens and start Vite dev server
npm run build     # Pack specimens, type-check with tsc, and build dist/
npm run preview   # Preview the built static dist/ locally
```

### Project Layout

| Folder / File | Purpose |
| --- | --- |
| `src/` | React 19 + TypeScript frontend (`Lobby`, `GameArena`, `Scorecard`, `BrandLogo`, Web Audio `soundEngine`, syntax highlighting, LCS line diff). |
| `src/game/engine.ts` | Private closure game engine decoding `specimens.bin`, managing session shuffling, answer verification, and scoring without exposing answers in React state or `localStorage`. |
| `scripts/` | Dataset pairing (`sync-data.mjs`) and gzip + XOR binary packer (`pack-specimens.mjs`). |
| `research/` | Isolated blind research corpus: pre-2022 OSS snippets (`real_code/`), bare-context prompts (`prompts/`), and AI outputs (`ai_generated/<model>/`). |
| `dist/` | Generated, gitignored static build ready for GitHub Pages. |

</details>

## Dataset

The research corpus contains 1,000 real functions across 10 languages (Python, JavaScript, TypeScript, Go, Rust, C, C++, Java, C#, PHP) extracted from 48 permissively licensed open-source repositories (MIT, Apache-2.0, BSD-2/3-Clause, Zlib) with commits strictly prior to `2022-01-01`. Each function is paired with bare-context prompts in `research/prompts/` and AI-generated implementations in `research/ai_generated/<model>/`.

## License

[![GNU AGPLv3](https://www.gnu.org/graphics/agplv3-155x51.png)](./LICENSE)

**meatproxy** is licensed under the [GNU Affero General Public License v3.0](./LICENSE) (`AGPL-3.0`). You are free to use, modify, and redistribute it, provided any public distribution or network-hosted derivative shares its source code under the same license.
