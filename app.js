(function () {
  // Theme toggle. The choice is remembered in this browser only.
  const root = document.documentElement;
  const btn = document.getElementById("theme");
  try {
    const saved = localStorage.getItem("theme");
    if (saved) root.dataset.theme = saved;
  } catch (e) { /* storage blocked: follow the system theme */ }
  btn.addEventListener("click", () => {
    const dark = root.dataset.theme === "dark" ||
      (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });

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

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function card(r) {
    const note = HIGHLIGHT[r.name];
    const article = el("article", "card" + (note ? " highlight" : ""));
    if (note) article.append(el("p", "badge", "Featured"));
    article.append(el("h3", "", r.name), el("p", "", r.description || "No description yet."));

    const meta = el("div", "meta");
    meta.append(
      el("span", "lang", r.language || "Other"),
      el("span", "", "★ " + r.stargazers_count)
    );
    const links = el("div", "links");
    links.append(Object.assign(el("a", "btn", "Repository"), {
      href: r.html_url, target: "_blank", rel: "noopener"
    }));
    if (/^https?:\/\//.test(r.homepage || "")) {
      links.append(Object.assign(el("a", "btn primary", "Live site"), {
        href: r.homepage, target: "_blank", rel: "noopener"
      }));
    }
    article.append(meta, links);
    return article;
  }

  function render() {
    const term = q.value.trim().toLowerCase();
    const l = lang.value;
    const list = repos.filter(r =>
      (!l || r.language === l) &&
      (!term || (r.name + " " + (r.description || "")).toLowerCase().includes(term)));
    grid.replaceChildren(...list.map(card));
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
      status.textContent = "Projects could not be loaded right now. " +
        "Browse them directly at github.com/kamalsoft.";
    });

  q.addEventListener("input", render);
  lang.addEventListener("change", render);

  // Articles from dev.to. The public API needs no key.
  const articles = document.getElementById("articles");
  const astatus = document.getElementById("articles-status");
  fetch("https://dev.to/api/articles?username=kamalsoft&per_page=100")
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(list => {
      if (!list.length) { astatus.textContent = "No articles yet."; return; }
      articles.replaceChildren(...list.map(a => {
        const item = el("article", "skill");
        const h = el("h3");
        h.append(Object.assign(el("a", "", a.title), {
          href: a.url, target: "_blank", rel: "noopener"
        }));
        const tags = el("p", "tags");
        tags.append(...(a.tag_list || []).map(t => el("span", "", t)));
        item.append(h, el("p", "", a.description || ""), tags);
        return item;
      }));
    })
    .catch(() => {
      astatus.textContent = "Articles could not be loaded right now. " +
        "Read them directly at dev.to/kamalsoft.";
    });
})();
