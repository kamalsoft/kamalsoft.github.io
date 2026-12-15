(function () {
  // Theme: dark by default. The choice is remembered in this browser only.
  const root = document.documentElement;
  const btn = document.getElementById("theme");
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") root.dataset.theme = saved;
  } catch (e) { /* storage blocked: stay on the default */ }
  btn.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });

  // Full-screen menu. Escape or any link closes it.
  const menu = document.getElementById("menu");
  const menuBtn = document.getElementById("menu-btn");
  function setMenu(open) {
    menu.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.textContent = open ? "Close" : "Menu";
    if (open) menu.querySelector("a").focus();
    else menuBtn.focus();
  }
  menuBtn.addEventListener("click", () => setMenu(menu.hidden));
  menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !menu.hidden) setMenu(false); });

  // Local time in the footer.
  const clock = document.getElementById("clock");
  const tick = () => {
    clock.textContent = new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit" }).format(new Date());
  };
  tick();
  setInterval(tick, 30000);

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  // Repos kept off the page. The site itself, and repos the owner has chosen to hide.
  const HIDDEN = new Set(["kamalsoft.github.io", "kamalsoft", "fleetapp", "m3u-editor"]);

  // Repos pinned to the top, with a note on why each matters.
  const HIGHLIGHT = {
    "repo-security-auditor": "Audits repos, skills, hooks and MCP servers for risk before you adopt them.",
    "skills-create-applications-with-the-copilot-cli": "GitHub Skills exercise on building applications with the Copilot CLI.",
    "skills-expand-your-team-with-copilot": "GitHub Skills exercise on working with the Copilot cloud agent as a team.",
    "buddy": "Hands-free voice assistant for the Fitbit Versa 4, built on an Alexa skill, a FastAPI bridge and Gemini."
  };

  // Public repos from the GitHub API. Private repos never appear here.
  const grid = document.getElementById("grid");
  const status = document.getElementById("status");
  const q = document.getElementById("q");
  const lang = document.getElementById("lang");
  let repos = [];

  function repoRow(r) {
    const note = HIGHLIGHT[r.name];
    const item = el("li", "row-item" + (note ? " highlight" : ""));
    const main = el("div", "row-main");
    if (note) main.append(el("p", "badge", "Featured · " + note));
    const h = el("h3");
    h.append(Object.assign(el("a", "", r.name), { href: r.html_url, target: "_blank", rel: "noopener" }));
    main.append(h, el("p", "", r.description || "No description yet."));
    const meta = el("div", "row-meta");
    meta.append(el("span", "lang", r.language || "Other"), el("span", "", "★ " + r.stargazers_count));
    main.append(meta);
    const links = el("div", "row-links");
    if (/^https?:\/\//.test(r.homepage || "")) {
      links.append(Object.assign(el("a", "btn primary", "Live site"), { href: r.homepage, target: "_blank", rel: "noopener" }));
    }
    links.append(Object.assign(el("a", "btn", "Repository"), { href: r.html_url, target: "_blank", rel: "noopener" }));
    item.append(main, links);
    return item;
  }

  function render() {
    const term = q.value.trim().toLowerCase();
    const l = lang.value;
    const list = repos.filter(r =>
      (!l || r.language === l) &&
      (!term || (r.name + " " + (r.description || "")).toLowerCase().includes(term)));
    grid.replaceChildren(...list.map(repoRow));
    status.textContent = list.length ? "" : "No projects match. Try another search.";
  }

  fetch("https://api.github.com/users/kamalsoft/repos?per_page=100&type=public&sort=updated")
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(data => {
      repos = data
        .filter(r => !r.private && !HIDDEN.has(r.name))
        .sort((a, b) => (!!HIGHLIGHT[b.name] - !!HIGHLIGHT[a.name]) ||
          b.stargazers_count - a.stargazers_count || a.name.localeCompare(b.name));
      const langs = [...new Set(repos.map(r => r.language).filter(Boolean))].sort();
      lang.append(...langs.map(x => el("option", "", x)));
      render();
    })
    .catch(() => {
      status.textContent = "Projects could not be loaded right now. Browse them directly at github.com/kamalsoft.";
    });

  q.addEventListener("input", render);
  lang.addEventListener("change", render);

  // Articles from dev.to. The public API needs no key.
  const articles = document.getElementById("articles");
  const astatus = document.getElementById("articles-status");
  const dateFmt = new Intl.DateTimeFormat(undefined, { year: "numeric", month: "short", day: "numeric" });
  fetch("https://dev.to/api/articles?username=kamalsoft&per_page=100")
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(list => {
      if (!list.length) { astatus.textContent = "No articles yet."; return; }
      articles.replaceChildren(...list.map(a => {
        const item = el("li", "row-item");
        const main = el("div", "row-main");
        const h = el("h3");
        h.append(Object.assign(el("a", "", a.title), { href: a.url, target: "_blank", rel: "noopener" }));
        main.append(el("p", "kind", dateFmt.format(new Date(a.published_at))), h, el("p", "", a.description || ""));
        const tags = el("div", "tags");
        tags.append(...(a.tag_list || []).map(t => el("span", "", t)));
        main.append(tags);
        item.append(main);
        return item;
      }));
    })
    .catch(() => {
      astatus.textContent = "Articles could not be loaded right now. Read them directly at dev.to/kamalsoft.";
    });
})();
