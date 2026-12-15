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

  // Theme: light by default. The choice is remembered in this browser only.
  const themeBtn = document.getElementById("theme");
  try {
    if (localStorage.getItem("theme") === "dark") root.dataset.theme = "dark";
  } catch (e) { /* storage blocked: stay on the default */ }
  themeBtn.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });

  // Preloader: lift the curtain once the page is ready.
  const preloader = document.getElementById("preloader");
  const lift = () => {
    preloader.classList.add("done");
    setTimeout(() => preloader.classList.add("gone"), 1200);
  };
  if (document.readyState === "complete") setTimeout(lift, reduceMotion ? 0 : 500);
  else window.addEventListener("load", () => setTimeout(lift, reduceMotion ? 0 : 500));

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
  document.querySelectorAll(".statement").forEach(s => io ? io.observe(s) : s.querySelectorAll(".line-inner").forEach(n => n.classList.add("in")));

  // Full-screen drawer. Escape or any link closes it.
  const menu = document.getElementById("menu");
  const menuBtn = document.getElementById("menu-btn");
  function setMenu(open) {
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(() => menu.classList.add("open"));
      menu.querySelector("a").focus();
    } else {
      menu.classList.remove("open");
      setTimeout(() => { if (!menu.classList.contains("open")) menu.hidden = true; }, reduceMotion ? 0 : 800);
      menuBtn.focus();
    }
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  menuBtn.addEventListener("click", () => setMenu(menu.hidden || !menu.classList.contains("open")));
  menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  menu.addEventListener("click", e => { if (e.target === menu) setMenu(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("open")) setMenu(false); });

  // Scroll: show the floating menu button past the first screen, parallax the footer, and drive the marquee.
  const hero = document.querySelector(".hero");
  const track = document.querySelector(".track");
  const footer = document.querySelector(".footer-inner");
  let lastY = scrollY;
  let velocity = 0;
  let boost = 0;
  let ticking = false;

  function frame() {
    const y = scrollY;
    const delta = y - lastY;
    lastY = y;
    velocity = delta;

    body.classList.toggle("is-scrolled", y > innerHeight);

    if (!reduceMotion && footer) {
      const r = footer.parentElement.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight - r.top) / innerHeight));
      footer.style.transform = "translateY(" + (-35 * (1 - p)).toFixed(2) + "%)";
    }
    ticking = false;
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  frame();

  // Marquee: scrolling speeds it up, and scrolling up runs it backwards.
  if (track && !reduceMotion) {
    const tick = () => {
      const target = Math.max(-3, Math.min(3, velocity * 0.12));
      boost += (target - boost) * 0.08;
      velocity *= 0.85;
      const anim = track.getAnimations()[0];
      if (anim) anim.playbackRate = Math.abs(1 + boost) < 0.05 ? 0.05 : 1 + boost;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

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
  const HIDDEN = new Set(["kamalsoft.github.io", "kamalsoft", "fleetapp", "m3u-editor"]);

  // Repos pinned to the top, with a note on why each matters.
  const HIGHLIGHT = {
    "repo-security-auditor": "Audits repos, skills, hooks and MCP servers for risk before you adopt them.",
    "skills-create-applications-with-the-copilot-cli": "GitHub Skills exercise on building applications with the Copilot CLI.",
    "skills-expand-your-team-with-copilot": "GitHub Skills exercise on working with the Copilot cloud agent as a team.",
    "buddy": "Hands-free voice assistant for the Fitbit Versa 4, built on an Alexa skill, a FastAPI bridge and Gemini."
  };

  // Projects: public repos from the GitHub API. Private repos never appear here.
  const grid = document.getElementById("grid");
  const status = document.getElementById("status");
  const q = document.getElementById("q");
  const lang = document.getElementById("lang");
  let repos = [];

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
    if (/^https?:\/\//.test(r.homepage || "")) {
      actions.append(Object.assign(el("a", "btn primary", "Live site"), { href: r.homepage, target: "_blank", rel: "noopener" }));
    }
    actions.append(Object.assign(el("a", "btn", "Repository"), { href: r.html_url, target: "_blank", rel: "noopener" }));
    item.append(title, meta, actions);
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

  // Writing: articles from dev.to. The public API needs no key.
  const articles = document.getElementById("articles");
  const astatus = document.getElementById("articles-status");
  const dateFmt = new Intl.DateTimeFormat(undefined, { year: "numeric", month: "short", day: "numeric" });
  fetch("https://dev.to/api/articles?username=kamalsoft&per_page=100")
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(list => {
      if (!list.length) { astatus.textContent = "No articles yet."; return; }
      articles.replaceChildren(...list.map(a => {
        const item = el("li", "index-item");
        const title = el("div", "index-title");
        const h = el("h3");
        h.append(Object.assign(el("a", "", a.title), { href: a.url, target: "_blank", rel: "noopener" }));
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
})();
