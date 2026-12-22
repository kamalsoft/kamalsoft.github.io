(function () {
  const root = document.documentElement;
  const body = document.body;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;
  root.classList.add("js");

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  // Theme: light by default. The head script applies the saved choice before first paint; this keeps the toggle's label accurate.
  const isDark = () => root.dataset.theme !== "light";
  const labelThemeToggles = () => document.querySelectorAll(".theme-toggle").forEach(btn => {
    const label = isDark() ? "Switch to light theme" : "Switch to dark theme";
    btn.setAttribute("aria-label", label);
    btn.title = label;
  });
  labelThemeToggles();
  document.querySelectorAll(".theme-toggle").forEach(btn => btn.addEventListener("click", () => {
    root.dataset.theme = isDark() ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) { /* storage blocked: the choice lasts for this visit only */ }
    labelThemeToggles();
  }));

  // Content eases in as it scrolls into view. Without JavaScript, or with reduced motion, everything stays visible.
  if (!reduceMotion && "IntersectionObserver" in window) {
    const targets = [...document.querySelectorAll(".section-head, .index-item, .chips li, .about-photo, .about-text, .facts div, .contact-links li")];
    const ease = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        ease.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    targets.forEach((n, i) => {
      n.classList.add("reveal");
      n.style.setProperty("--d", ((i % 6) * 0.06).toFixed(2) + "s");
      ease.observe(n);
    });
  }

  // Masked line reveal: the intro statement rises into place as it scrolls in.
  const io = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll(".line-inner").forEach((n, i) => {
        n.style.setProperty("--d", (i * 0.08) + "s");
        n.classList.add("in");
      });
      io.unobserve(entry.target);
    });
  }, { threshold: 0.3 }) : null;
  document.querySelectorAll(".statement").forEach(s => {
    if (io) io.observe(s);
    else s.querySelectorAll(".line-inner").forEach(n => n.classList.add("in"));
  });

  // Drawer: a modal dialog. Focus stays inside while it is open; Escape or a link closes it.
  const menu = document.getElementById("menu");
  const menuBtn = document.getElementById("menu-btn");
  const isOpen = () => menu.classList.contains("open");
  function setMenu(open) {
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(() => menu.classList.add("open"));
      menu.querySelector("a").focus();
    } else {
      menu.classList.remove("open");
      setTimeout(() => { if (!isOpen()) menu.hidden = true; }, reduceMotion ? 0 : 800);
      menuBtn.focus();
    }
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    body.classList.toggle("menu-open", open);
  }
  menuBtn.addEventListener("click", () => setMenu(!isOpen()));
  menu.addEventListener("click", e => {
    if (e.target.closest("a")) setMenu(false);
    else if (e.target === menu) setMenu(false);
  });
  document.addEventListener("keydown", e => {
    if (!isOpen()) return;
    if (e.key === "Escape") { setMenu(false); return; }
    if (e.key !== "Tab") return;
    const items = [...menu.querySelectorAll("a, button")];
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  // Scroll: show the floating menu button past the first screen, and parallax the footer.
  const footerInner = document.querySelector(".footer-inner");
  let lastY = scrollY;
  let velocity = 0;
  let boost = 0;
  let ticking = false;

  function frame() {
    const y = scrollY;
    velocity = y - lastY;
    lastY = y;
    body.classList.toggle("is-scrolled", y > innerHeight);
    if (!reduceMotion && footerInner) {
      const r = footerInner.parentElement.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight - r.top) / innerHeight));
      footerInner.style.transform = "translateY(" + (-24 * (1 - p)).toFixed(1) + "px)";
    }
    ticking = false;
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  frame();

  // Magnetic buttons: pull toward the pointer, then spring back on leave.
  if (finePointer && !reduceMotion) {
    document.querySelectorAll(".magnet").forEach(btn => {
      const label = btn.querySelector("span");
      btn.addEventListener("pointermove", e => {
        const r = btn.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        btn.style.transform = "translate(" + (dx * 0.35) + "px," + (dy * 0.35) + "px)";
        if (label) label.style.transform = "translate(" + (dx * 0.18) + "px," + (dy * 0.18) + "px)";
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
        if (label) label.style.transform = "";
      });
    });
  }

  // Repos kept off the page. The site itself, and repos the owner has chosen to hide.
  // resonique-server is shown as the "Server repo" link under Resonique, not as a separate card.
  const HIDDEN = new Set(["kamalsoft.github.io", "kamalsoft", "fleetapp", "m3u-editor", "resonique-server"]);

  // Repos pinned to the top, with a note on why each matters.
  const HIGHLIGHT = {
    "repo-security-auditor": "Audits repos, skills, hooks and MCP servers for risk before you adopt them.",
    "skills-create-applications-with-the-copilot-cli": "GitHub Skills exercise on building applications with the Copilot CLI.",
    "skills-expand-your-team-with-copilot": "GitHub Skills exercise on working with the Copilot cloud agent as a team.",
    "buddy": "Hands-free voice assistant for the Fitbit Versa 4, built on an Alexa skill, a FastAPI bridge and Gemini."
  };
  // Live sites hosted on GitHub Pages, for repos whose homepage field is not set.
  const LIVE_SITES = {
    "KTamilCalendar": "https://kamalsoft.github.io/KTamilCalendar/",
    "TamilLearning": "https://kamalsoft.github.io/TamilLearning/",
    "sudoku": "https://kamalsoft.github.io/sudoku/",
    "mathCrossWord": "https://kamalsoft.github.io/mathCrossWord/",
    "macOS-cheat-sheet": "https://kamalsoft.github.io/macOS-cheat-sheet/",
    "holidaydeals": "https://kamalsoft.github.io/holidaydeals/",
    "gitTracker": "https://kamalsoft.github.io/gitTracker/"
  };
  const PAGE = 10;

  // Projects: public repos from the GitHub API. Private repos never appear here.
  const grid = document.getElementById("grid");
  const status = document.getElementById("status");
  const more = document.getElementById("grid-more");
  const q = document.getElementById("q");
  const lang = document.getElementById("lang");
  let repos = [];
  let shown = PAGE;

  function repoRow(r) {
    const note = HIGHLIGHT[r.name];
    const item = el("li", "index-item" + (note ? " highlight" : ""));
    const title = el("div", "index-title");
    if (note) title.append(el("p", "badge", "Featured · " + note));
    const h = el("h3");
    h.append(Object.assign(el("a", "", r.name), { href: r.html_url, target: "_blank", rel: "noopener" }));
    title.append(h, el("p", "", r.description || "No description yet."));
    const meta = el("div", "index-meta");
    meta.append(el("span", "lang", r.language || "Other"), el("span", "", "★ " + r.stargazers_count));
    const actions = el("div", "index-actions");
    const live = r.homepage || LIVE_SITES[r.name] || "";
    if (/^https?:\/\//.test(live)) {
      actions.append(Object.assign(el("a", "btn primary", "Live site"), { href: live, target: "_blank", rel: "noopener" }));
    }
    actions.append(Object.assign(el("a", "btn", "Repository"), { href: r.html_url, target: "_blank", rel: "noopener" }));
    item.append(title, meta, actions);
    return item;
  }

  function render(resetPage) {
    if (resetPage) shown = PAGE;
    const term = q.value.trim().toLowerCase();
    const l = lang.value;
    const list = repos.filter(r =>
      (!l || r.language === l) &&
      (!term || (r.name + " " + (r.description || "")).toLowerCase().includes(term)));
    grid.replaceChildren(...list.slice(0, shown).map(repoRow));
    more.hidden = list.length <= shown;
    status.textContent = list.length ? "Showing " + Math.min(shown, list.length) + " of " + list.length + " projects." : "No projects match. Try another search.";
  }
  more.addEventListener("click", () => { shown += PAGE; render(false); });

  // The status keeps the build snapshot text until the live data arrives (no spinner on first paint).
  // Saved list first (refreshed daily by a workflow), then the live API if the file is missing.
  const liveRepos = () => fetch("https://api.github.com/users/kamalsoft/repos?per_page=100&type=public&sort=updated")
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
  fetch("projects.json")
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .catch(liveRepos)
    .then(data => {
      repos = data
        .filter(r => !r.private && !HIDDEN.has(r.name))
        .sort((a, b) => (!!HIGHLIGHT[b.name] - !!HIGHLIGHT[a.name]) ||
          b.stargazers_count - a.stargazers_count || a.name.localeCompare(b.name));
      const langs = [...new Set(repos.map(r => r.language).filter(Boolean))].sort();
      lang.append(...langs.map(x => el("option", "", x)));
      render(true);
    })
    .catch(() => {
      status.textContent = "Projects could not be loaded right now. Browse them directly at github.com/kamalsoft.";
    });

  q.addEventListener("input", () => render(true));
  lang.addEventListener("change", () => render(true));

  // Writing: articles from dev.to. The public API needs no key. The same title published twice is shown once.
  const articles = document.getElementById("articles");
  const astatus = document.getElementById("articles-status");
  const dateFmt = new Intl.DateTimeFormat(undefined, { year: "numeric", month: "short", day: "numeric" });
  fetch("https://dev.to/api/articles?username=kamalsoft&per_page=100")
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(list => {
      const seenTitles = new Set();
      const unique = list.filter(a => !seenTitles.has(a.title) && seenTitles.add(a.title));
      if (!unique.length) { astatus.textContent = "No articles yet."; return; }
      astatus.textContent = "";
      articles.replaceChildren(...unique.map(a => {
        const item = el("li", "index-item");
        const title = el("div", "index-title");
        const h = el("h3");
        const link = el("a", "", a.title);
        if (/^https:\/\//.test(a.url || "")) Object.assign(link, { href: a.url, target: "_blank", rel: "noopener" });
        h.append(link);
        title.append(h, el("p", "", a.description || ""));
        const meta = el("div", "index-meta");
        meta.append(el("span", "", dateFmt.format(new Date(a.published_at))), el("span", "", (a.tag_list || []).join(", ")));
        item.append(title, meta);
        return item;
      }));
    })
    .catch(() => {
      astatus.textContent = "Articles could not be loaded right now. Read them directly at dev.to/kamalsoft.";
    });
  // Reading progress and current section in the header.
  const progress = document.querySelector(".progress");
  const navLinks = [...document.querySelectorAll(".inline-nav a")];
  const sectionIds = navLinks.map(a => a.getAttribute("href").slice(1));
  const setCurrent = id => navLinks.forEach(a => {
    if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  });
  const sectionIO = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) setCurrent(entry.target.id); });
  }, { rootMargin: "-45% 0px -50% 0px" }) : null;
  sectionIds.forEach(id => { const s = document.getElementById(id); if (s && sectionIO) sectionIO.observe(s); });
  addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = "scaleX(" + (max > 0 ? Math.min(1, scrollY / max) : 0).toFixed(4) + ")";
  }, { passive: true });

  // Typewriter role: the full role line first, then focus areas typed in turn.
  const roleText = document.getElementById("role-text");
  const roleLines = [
    "Forward Deployed Engineer · Principal Systems Engineer · Open-Source AI Builder",
    "Enterprise modernization",
    "Building local-first AI",
    "Engineering edge systems"
  ];
  if (!reduceMotion && roleText) {
    let line = 0;
    let pos = roleLines[0].length;
    let deleting = true;
    const step = () => {
      const text = roleLines[line];
      if (deleting) {
        pos--;
        roleText.textContent = text.slice(0, pos);
        if (pos === 0) { deleting = false; line = (line + 1) % roleLines.length; }
        setTimeout(step, 30);
      } else {
        pos++;
        roleText.textContent = roleLines[line].slice(0, pos);
        if (pos === roleLines[line].length) { deleting = true; setTimeout(step, 2600); }
        else setTimeout(step, 60);
      }
    };
    setTimeout(step, 2600);
  }

})();

// Keep the footer year current.
document.querySelectorAll(".copy-year").forEach(el => { el.textContent = new Date().getFullYear(); });
