# Lakshmi Builds — Project Library

A curated, browsable library of **100 real-world coding projects** across 8 tracks.
Each card carries a one-line pitch and links straight to source code on GitHub.
The grid shuffles on load, so projects appear mixed; filter by category or search by name,
then tap a card → land on the code.

> Concept inspired by project-directory sites, rebuilt from scratch in the
> **Lakshmi Builds** brand (warm yellow → orange) with original layout, styling and code.

## ✨ Features

- **100 projects** across Full Stack, React, Python, Java, C++, Data Science, Machine Learning & Games
- **A one-line pitch on every card** so viewers get the gist without a full write-up
- **Whole-card links** — clicking anywhere on a card opens its source code in a new tab
- **Shuffled grid** + **live search** + **category filters** with per-category counts
- **Creative hero** with animated aurora, count-up stats and a scrolling tech-tag marquee
- **Responsive**, reduced-motion friendly, keyboard accessible
- **Zero dependencies, zero build step** — plain HTML/CSS/JS

## 🚀 Run it

Just open `index.html` in any browser — no server required (data is bundled in `data.js`).

Prefer a local server (recommended for a clean URL / testing)?

```bash
# from this folder
python -m http.server 8000
# then visit http://localhost:8000
```

## 🗂 Files

| File | Purpose |
|------|---------|
| `index.html` | Page markup (header, hero, filters, grid, contribute steps, footer) |
| `styles.css` | Lakshmi Builds theme — edit the `:root` variables to retint the brand |
| `data.js`    | The project list — **this is the file you edit to add projects** |
| `app.js`     | Rendering, filtering and search logic |

## ➕ Add / edit projects

Open `data.js` and add a line to the `window.PROJECTS` array:

```js
{ title: "My Awesome App", blurb: "One line on what it does.", category: "React", githubLink: "https://github.com/me/my-app" },
```

- `category` should match one of: `Full Stack`, `React`, `Python`, `Java`, `C++`, `Data Science`, `Machine Learning`, `Games`.
- To add a **new** category, also list it in `CATEGORY_ORDER` in `app.js` and add a
  `.cat-yourcategory` colour rule in `styles.css` (the class is the lowercased, symbol-stripped name).

### Point every card at your own GitHub

Open `app.js` and set `GITHUB_USER` near the top:

```js
const GITHUB_USER = "your-username";   // rewrites every link to github.com/your-username/<repo>
```

Leave it `null` to keep the original working source-code links.

## 🎨 Rebrand

All colours live at the top of `styles.css`:

```css
:root {
  --yellow: #FFC01E;
  --orange: #FF6A00;
  --grad: linear-gradient(135deg, #FFC01E, #FF8A00, #FF5A00);
  /* ... */
}
```

## 🌐 Deploy (free)

- **GitHub Pages** — push these files to a repo → Settings → Pages → deploy from `main`.
- **Netlify / Vercel** — drag-and-drop this folder, or connect the repo. No build command needed.

## 📌 Note on the project links

The repositories linked here belong to their original open-source authors (the seed list
was extracted from a public project directory). Swap them for your own repos anytime by
editing `data.js`.

---

© 2026 Lakshmi Builds
