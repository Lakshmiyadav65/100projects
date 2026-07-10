/* =============================================================================
   Lakshmi Builds — app logic
   Renders project cards, category filters and live search.
   Each card is an <a> that opens its source code on GitHub in a new tab.
   ============================================================================= */
(function () {
  "use strict";

  // Set this to your GitHub username to reroute EVERY card to your account,
  // e.g. GITHUB_USER = "lakshmi" turns .../owner/repo into .../lakshmi/repo.
  // Leave it null to keep the original working source-code links.
  const GITHUB_USER = null;

  const PROJECTS = Array.isArray(window.PROJECTS) ? window.PROJECTS.slice() : [];

  // Display order for the filter chips. Any category present in the data but not
  // listed here is appended automatically.
  const CATEGORY_ORDER = ["Full Stack", "React", "Python", "Java", "C++", "Data Science", "Machine Learning", "Games"];

  const els = {
    grid: document.getElementById("grid"),
    filters: document.getElementById("filters"),
    search: document.getElementById("search"),
    empty: document.getElementById("empty"),
    count: document.getElementById("result-count"),
    statProjects: document.getElementById("stat-projects"),
    statCats: document.getElementById("stat-cats"),
    marquee: document.getElementById("marquee"),
  };

  let activeCategory = "All";
  let query = "";
  let ordered = [];

  // ── Helpers ────────────────────────────────────────────────────────────
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "");

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );
  }

  // "https://github.com/owner/repo/tree/x" -> "owner / repo"
  function repoLabel(url) {
    try {
      const parts = new URL(url).pathname.split("/").filter(Boolean);
      if (parts[0] === "topics") return "topics / " + (parts[1] || "");
      if (parts.length >= 2) return `${parts[0]} / ${parts[1]}`;
      return parts[0] || url;
    } catch {
      return url;
    }
  }

  // Optionally rewrite links to point at GITHUB_USER's account.
  function linkFor(p) {
    if (!GITHUB_USER) return p.githubLink;
    try {
      const parts = new URL(p.githubLink).pathname.split("/").filter(Boolean);
      const repo = parts[0] === "topics" ? parts[1] : parts[1];
      return repo ? `https://github.com/${GITHUB_USER}/${repo}` : p.githubLink;
    } catch {
      return p.githubLink;
    }
  }

  // Fisher–Yates shuffle so the default view is mixed, not grouped.
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const categories = (() => {
    const found = [...new Set(PROJECTS.map((p) => p.category))];
    const inOrder = CATEGORY_ORDER.filter((c) => found.includes(c));
    const extras = found.filter((c) => !inOrder.includes(c));
    return ["All", ...inOrder, ...extras];
  })();

  // ── Filter chips ───────────────────────────────────────────────────────
  function renderFilters() {
    els.filters.innerHTML = "";
    categories.forEach((cat) => {
      const n = cat === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length;
      const chip = document.createElement("button");
      chip.className = "chip";
      chip.type = "button";
      chip.setAttribute("role", "tab");
      chip.setAttribute("aria-selected", String(cat === activeCategory));
      chip.dataset.category = cat;
      chip.innerHTML = `${esc(cat)}<span class="chip-count">${n}</span>`;
      chip.addEventListener("click", () => {
        activeCategory = cat;
        renderFilters();
        renderGrid();
      });
      els.filters.appendChild(chip);
    });
  }

  // ── One card ───────────────────────────────────────────────────────────
  function cardHTML(p, i) {
    const catClass = "cat-" + slug(p.category);
    return `
      <a class="card" href="${esc(linkFor(p))}" target="_blank" rel="noopener noreferrer"
         style="animation-delay:${Math.min(i * 22, 400)}ms"
         aria-label="${esc(p.title)} — open source code on GitHub (opens in a new tab)">
        <div class="card-top">
          <span class="badge ${catClass}">${esc(p.category)}</span>
          <svg class="ext-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
            <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <h3 class="card-title">${esc(p.title)}</h3>
        <p class="card-blurb">${esc(p.blurb)}</p>
        <p class="card-repo"><b>github.com</b>/${esc(repoLabel(linkFor(p)))}</p>
        <span class="card-cta">View source code →</span>
      </a>`;
  }

  // ── Grid ───────────────────────────────────────────────────────────────
  function renderGrid() {
    const q = query.trim().toLowerCase();
    const list = ordered.filter((p) => {
      const matchCat = activeCategory === "All" || p.category === activeCategory;
      const matchQ = !q || p.title.toLowerCase().includes(q) || p.blurb.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    els.grid.innerHTML = list.map(cardHTML).join("");
    els.empty.hidden = list.length > 0;

    const label = activeCategory === "All" ? "" : ` in ${activeCategory}`;
    els.count.textContent = list.length
      ? `Showing ${list.length} project${list.length === 1 ? "" : "s"}${label}${q ? ` for “${query.trim()}”` : ""}`
      : "";
  }

  // ── Marquee of category tags ───────────────────────────────────────────
  function renderMarquee() {
    if (!els.marquee) return;
    const tags = categories.filter((c) => c !== "All");
    const row = tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("");
    els.marquee.innerHTML = `<div class="marquee-track">${row}${row}</div>`;
  }

  // ── Init ───────────────────────────────────────────────────────────────
  function init() {
    if (!PROJECTS.length) {
      if (els.count) els.count.textContent = "No projects loaded. Check that data.js is present.";
      return;
    }
    ordered = shuffle(PROJECTS);

    if (els.statCats) els.statCats.textContent = categories.length - 1; // minus "All"
    if (els.statProjects) animateCount(els.statProjects, PROJECTS.length);

    els.search.addEventListener("input", (e) => {
      query = e.target.value;
      renderGrid();
    });

    renderMarquee();
    renderFilters();
    renderGrid();
  }

  function animateCount(node, target) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { node.textContent = target; return; }
    const start = performance.now(), dur = 900;
    (function step(t) {
      const p = Math.min((t - start) / dur, 1);
      node.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    })(start);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
