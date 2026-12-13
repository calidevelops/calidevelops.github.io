/* ==========================================================
   CONFIGURACIÓN: edita estos valores para personalizar el sitio
   ========================================================== */
const CONFIG = {
  githubUser: "calidevelops",
  name: "Cali",
  description:
    "Desarrollador en formación que aprende construyendo: apps web con JavaScript, juegos en HTML5 Canvas y aplicaciones en Java.",
  roles: ["Desarrollador Web", "JavaScript & Java", "Creador de juegos en Canvas"],

  social: {
    github: "https://github.com/calidevelops",
  },

  skills: [
    { icon: "🎨", title: "Frontend", items: ["HTML5", "CSS3", "JavaScript (ES6+)", "Manipulación del DOM", "Diseño responsive"] },
    { icon: "🎮", title: "Desarrollo de juegos", items: ["HTML5 Canvas", "Game loop", "Detección de colisiones", "Eventos de teclado"] },
    { icon: "☕", title: "Backend con Java", items: ["Java", "POO", "Patrón MVC", "HttpClient", "Gson", "Consumo de APIs REST"] },
    { icon: "🛠️", title: "Herramientas", items: ["Git", "GitHub", "GitHub Pages", "Claude Code"] },
  ],

  // Número máximo de repos a mostrar. Repos a ocultar (por nombre).
  maxRepos: 9,
  hideRepos: ["calidevelops.github.io"],
  // Mostrar forks (claude-tetris y claude-asteroids son forks).
  showForks: false,

  // Se usa si la API de GitHub falla o no hay repos públicos.
  fallbackProjects: [
    {
      name: "Proyecto de ejemplo",
      description: "Describe aquí tu proyecto: qué problema resuelve y qué tecnologías usa.",
      language: "JavaScript",
      html_url: "https://github.com/calidevelops",
      homepage: "",
      stargazers_count: 0,
      forks_count: 0,
    },
  ],

  // Formulario: pega aquí tu endpoint de Formspree (https://formspree.io) o déjalo vacío
  // para abrir el cliente de correo con mailto.
  formEndpoint: "",
};

/* ==========================================================
   Utilidades
   ========================================================== */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

const LANG_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Python: "#3572A5",
  Java: "#b07219",
  PHP: "#4F5D95",
  "C#": "#178600",
  "C++": "#f34b7d",
  Go: "#00ADD8",
  Vue: "#41b883",
  Shell: "#89e051",
};

const ICONS = {
  github:
    '<svg viewBox="0 0 24 24"><path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z"/></svg>',
  linkedin:
    '<svg viewBox="0 0 24 24"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>',
  email:
    '<svg viewBox="0 0 24 24"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z"/></svg>',
};

const escapeHTML = (str = "") =>
  String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ==========================================================
   Contenido inicial
   ========================================================== */
function renderStatic() {
  $("#heroName").textContent = CONFIG.name;
  $("#heroDesc").textContent = CONFIG.description;
  $("#year").textContent = new Date().getFullYear();
  $("#avatar").src = `https://github.com/${CONFIG.githubUser}.png`;
  $("#moreRepos").href = `https://github.com/${CONFIG.githubUser}?tab=repositories`;

  $("#heroSocial").innerHTML = Object.entries(CONFIG.social)
    .filter(([key, url]) => url && ICONS[key])
    .map(
      ([key, url]) =>
        `<a href="${escapeHTML(url)}" target="_blank" rel="noopener" aria-label="${key}">${ICONS[key]}</a>`
    )
    .join("");

  $("#skills").innerHTML = CONFIG.skills
    .map(
      (group) => `
      <div class="skill-group reveal">
        <h3><span>${group.icon}</span> ${escapeHTML(group.title)}</h3>
        <div class="tags">${group.items.map((i) => `<span class="tag">${escapeHTML(i)}</span>`).join("")}</div>
      </div>`
    )
    .join("");
}

/* ==========================================================
   Efecto de escritura
   ========================================================== */
function typeEffect() {
  const el = $("#typed");
  const roles = CONFIG.roles;
  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;

  const tick = () => {
    const current = roles[roleIdx];
    charIdx += deleting ? -1 : 1;
    el.textContent = current.slice(0, charIdx);

    let delay = deleting ? 50 : 100;
    if (!deleting && charIdx === current.length) {
      delay = 1800;
      deleting = true;
    } else if (deleting && charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      delay = 400;
    }
    setTimeout(tick, delay);
  };
  tick();
}

/* ==========================================================
   Tema claro / oscuro
   ========================================================== */
function initTheme() {
  const root = document.documentElement;
  const btn = $("#themeToggle");
  const icon = $(".theme-icon", btn);
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  const saved = localStorage.getItem("theme") || (prefersLight ? "light" : "dark");

  const apply = (theme) => {
    root.dataset.theme = theme;
    icon.textContent = theme === "dark" ? "🌙" : "☀️";
    localStorage.setItem("theme", theme);
  };

  apply(saved);
  btn.addEventListener("click", () => apply(root.dataset.theme === "dark" ? "light" : "dark"));
}

/* ==========================================================
   Navegación
   ========================================================== */
function initNav() {
  const nav = $("#nav");
  const menu = $("#navMenu");
  const burger = $("#navBurger");
  const toTop = $("#toTop");
  const links = $$(".nav__link");

  const toggleMenu = (open) => {
    menu.classList.toggle("open", open);
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
  };

  burger.addEventListener("click", () => toggleMenu(!menu.classList.contains("open")));
  links.forEach((link) => link.addEventListener("click", () => toggleMenu(false)));
  toTop.addEventListener("click", () => window.scrollTo({ top: 0 }));

  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      nav.classList.toggle("scrolled", y > 20);
      toTop.classList.toggle("show", y > 500);
    },
    { passive: true }
  );

  // Resalta el enlace de la sección visible
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`));
      });
    },
    { rootMargin: "-50% 0px -50% 0px" }
  );
  $$("section[id]").forEach((s) => observer.observe(s));
}

/* ==========================================================
   Animación al hacer scroll
   ========================================================== */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

const observeReveals = () => $$(".reveal:not(.visible)").forEach((el) => revealObserver.observe(el));

/* ==========================================================
   GitHub: perfil y repositorios
   ========================================================== */
function animateCount(el, target) {
  const duration = 1200;
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    el.textContent = Math.floor(progress * target);
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

async function loadProfile() {
  try {
    const res = await fetch(`https://api.github.com/users/${CONFIG.githubUser}`);
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    $$("[data-stat]").forEach((el) => animateCount(el, data[el.dataset.stat] || 0));
  } catch (err) {
    console.warn("No se pudo cargar el perfil de GitHub:", err);
  }
}

function projectCard(repo) {
  const color = LANG_COLORS[repo.language] || "#8b949e";
  const demo = repo.homepage
    ? `<a href="${escapeHTML(repo.homepage)}" target="_blank" rel="noopener" title="Demo">Demo ↗</a>`
    : "";
  return `
    <article class="project reveal" data-lang="${escapeHTML(repo.language || "Otro")}">
      <div class="project__head">
        <span>📁</span>
        <div class="project__links">
          ${demo}
          <a href="${escapeHTML(repo.html_url)}" target="_blank" rel="noopener" title="Código">Código ↗</a>
        </div>
      </div>
      <h3>${escapeHTML(repo.name.replace(/[-_]/g, " "))}</h3>
      <p>${escapeHTML(repo.description || "Sin descripción.")}</p>
      <div class="project__meta">
        ${repo.language ? `<span><i class="lang-dot" style="background:${color}"></i>${escapeHTML(repo.language)}</span>` : ""}
        <span>★ ${repo.stargazers_count}</span>
        <span>⑂ ${repo.forks_count}</span>
      </div>
    </article>`;
}

function renderFilters(repos) {
  const langs = ["Todos", ...new Set(repos.map((r) => r.language || "Otro"))];
  const container = $("#filters");
  container.innerHTML = langs
    .map((l, i) => `<button class="filter-btn${i === 0 ? " active" : ""}" data-filter="${escapeHTML(l)}">${escapeHTML(l)}</button>`)
    .join("");

  container.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    $$(".filter-btn", container).forEach((b) => b.classList.toggle("active", b === btn));
    const filter = btn.dataset.filter;
    $$(".project").forEach((card) => {
      card.style.display = filter === "Todos" || card.dataset.lang === filter ? "" : "none";
    });
  });
}

async function loadProjects() {
  const container = $("#projects");
  let repos = [];

  try {
    const res = await fetch(`https://api.github.com/users/${CONFIG.githubUser}/repos?sort=updated&per_page=100`);
    if (!res.ok) throw new Error(res.status);
    repos = (await res.json())
      .filter((r) => (CONFIG.showForks || !r.fork) && !CONFIG.hideRepos.includes(r.name))
      .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.updated_at) - new Date(a.updated_at))
      .slice(0, CONFIG.maxRepos);
  } catch (err) {
    console.warn("No se pudieron cargar los repositorios:", err);
  }

  if (!repos.length) repos = CONFIG.fallbackProjects;

  container.innerHTML = repos.map(projectCard).join("");
  renderFilters(repos);
  observeReveals();
}

/* ==========================================================
   Formulario de contacto
   ========================================================== */
function initForm() {
  const form = $("#contactForm");
  const status = $("#formStatus");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));

    if (!CONFIG.formEndpoint) {
      const to = CONFIG.social.email.replace("mailto:", "");
      const subject = encodeURIComponent(`Contacto desde el portafolio: ${data.name}`);
      const body = encodeURIComponent(`${data.message}\n\n${data.name} <${data.email}>`);
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
      return;
    }

    status.textContent = "Enviando…";
    try {
      const res = await fetch(CONFIG.formEndpoint, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(res.status);
      status.textContent = "¡Mensaje enviado! Te responderé pronto.";
      form.reset();
    } catch {
      status.textContent = "Ocurrió un error. Inténtalo de nuevo más tarde.";
    }
  });
}

/* ==========================================================
   Inicio
   ========================================================== */
document.addEventListener("DOMContentLoaded", () => {
  renderStatic();
  initTheme();
  initNav();
  typeEffect();
  initForm();
  observeReveals();
  loadProfile();
  loadProjects();
});
