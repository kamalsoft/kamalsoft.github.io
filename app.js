(function () {
  // Theme toggle: remember the choice for this browser only.
  const root = document.documentElement;
  const btn = document.getElementById("theme");
  try {
    const saved = localStorage.getItem("theme");
    if (saved) root.dataset.theme = saved;
  } catch (e) { /* storage blocked: follow system theme */ }
  btn.addEventListener("click", () => {
    const dark = root.dataset.theme === "dark" ||
      (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });

  // Public repos from the GitHub API. Private repos never appear here.
  const grid = document.getElementById("grid");
  const status = document.getElementById("status");
  const q = document.getElementById("q");
  const lang = document.getElementById("lang");
  let repos = [];

  // Repos pinned to the top, with a note on why each matters.
  const HIGHLIGHT = {
    "repo-security-auditor": "Audits repos, skills, hooks and MCP servers for risk before you adopt them.",
    "skills-create-applications-with-the-copilot-cli": "GitHub Skills exercise: building applications with the Copilot CLI.",
    "skills-expand-your-team-with-copilot": "GitHub Skills exercise: working with the Copilot cloud agent as a team."
  };

  function card(r) {
    const el = document.createElement("article");
    el.className = "card" + (HIGHLIGHT[r.name] ? " highlight" : "");
    if (HIGHLIGHT[r.name]) {
      const badge = document.createElement("p");
      badge.className = "badge";
      badge.textContent = "Highlighted · " + HIGHLIGHT[r.name];
      el.append(badge);
    }
    const h = document.createElement("h3");
    h.textContent = r.name;
    const p = document.createElement("p");
    p.textContent = r.description || "No description yet.";
    const meta = document.createElement("div");
    meta.className = "meta";
    meta.append(
      Object.assign(document.createElement("span"), { textContent: r.language || "—" }),
      Object.assign(document.createElement("span"), { textContent: "★ " + r.stargazers_count })
    );
    const links = document.createElement("div");
    links.className = "links";
    links.append(Object.assign(document.createElement("a"), {
      className: "btn", href: r.html_url, target: "_blank", rel: "noopener", textContent: "Repo"
    }));
    if (/^https?:\/\//.test(r.homepage || "")) {
      links.append(Object.assign(document.createElement("a"), {
        className: "btn primary", href: r.homepage, target: "_blank", rel: "noopener", textContent: "Live"
      }));
    }
    el.append(h, p, meta, links);
    return el;
  }

  function render() {
    const term = q.value.trim().toLowerCase();
    const l = lang.value;
    const list = repos.filter(r =>
      (!l || r.language === l) &&
      (!term || (r.name + " " + (r.description || "")).toLowerCase().includes(term)));
    grid.replaceChildren(...list.map(card));
    status.textContent = list.length ? "" : "No projects match.";
  }

  fetch("https://api.github.com/users/kamalsoft/repos?per_page=100&type=public&sort=updated")
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(data => {
      repos = data
        .filter(r => !r.private && r.name !== "kamalsoft.github.io")
        .sort((a, b) => (!!HIGHLIGHT[b.name] - !!HIGHLIGHT[a.name]) ||
          b.stargazers_count - a.stargazers_count || a.name.localeCompare(b.name));
      const langs = [...new Set(repos.map(r => r.language).filter(Boolean))].sort();
      lang.append(...langs.map(x => Object.assign(document.createElement("option"), { value: x, textContent: x })));
      render();
    })
    .catch(() => {
      status.textContent = "Couldn't load projects right now (GitHub API limit or offline). " +
        "Browse them directly at github.com/kamalsoft.";
    });

  q.addEventListener("input", render);
  lang.addEventListener("change", render);
})();
