// ===== Helpers =====
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// ===== Year =====
$("#year").textContent = new Date().getFullYear();

// ===== Mobile menu =====
const menuBtn = $("#menuBtn");
const navLinks = $("#navLinks");

menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});

// Close menu on link click (mobile)
$$(".nav-link").forEach(a => {
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// ===== Theme toggle (with localStorage) =====
const themeToggle = $("#themeToggle");

function setTheme(mode) {
  document.body.classList.toggle("light", mode === "light");
  localStorage.setItem("theme", mode);
  themeToggle.textContent = mode === "light" ? "☀️" : "🌙";
}

const savedTheme = localStorage.getItem("theme") || "dark";
setTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.contains("light");
  setTheme(isLight ? "dark" : "light");
});

// ===== Projects data =====
const projects = [
  {
    title: "Task Manager",
    type: "fullstack",
    desc: "CRUD app with auth, REST API, and responsive UI.",
    stack: ["React", "Node", "PostgreSQL"],
    demo: "#",
    code: "#",
  },
  {
    title: "Landing Page",
    type: "frontend",
    desc: "Fast marketing landing page with animations and SEO basics.",
    stack: ["HTML", "CSS", "JS"],
    demo: "#",
    code: "#",
  },
  {
    title: "API Starter",
    type: "backend",
    desc: "Express API boilerplate with validation, logging and tests.",
    stack: ["Node", "Express", "Jest"],
    demo: "#",
    code: "#",
  },
];

const projectsGrid = $("#projectsGrid");

function renderProjects(filter = "all") {
  projectsGrid.innerHTML = "";
  const filtered = filter === "all" ? projects : projects.filter(p => p.type === filter);

  filtered.forEach(p => {
    const el = document.createElement("article");
    el.className = "card project";
    el.innerHTML = `
      <div class="meta">
        <span>${p.type.toUpperCase()}</span>
        <span>•</span>
        <span>${p.stack.join(" · ")}</span>
      </div>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <div class="actions">
        <a class="btn btn-small" href="${p.demo}" target="_blank" rel="noreferrer">Live</a>
        <a class="btn btn-ghost btn-small" href="${p.code}" target="_blank" rel="noreferrer">Code</a>
      </div>
    `;
    projectsGrid.appendChild(el);
  });
}

renderProjects();

// Filter buttons
$$(".pill").forEach(btn => {
  btn.addEventListener("click", () => {
    $$(".pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

// ===== Active section highlight =====
const sections = ["about", "skills", "projects", "contact"].map(id => document.getElementById(id));
const navMap = new Map($$(".nav-link").map(a => [a.getAttribute("href").replace("#",""), a]));

const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navMap.forEach(a => a.classList.remove("active"));
      const id = e.target.id;
      const link = navMap.get(id);
      if (link) link.classList.add("active");
    }
  });
}, { rootMargin: "-40% 0px -55% 0px", threshold: 0.01 });

sections.forEach(s => obs.observe(s));

// ===== Contact form (demo) =====
const form = $("#contactForm");
const formNote = $("#formNote");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = data.get("name");

  // This is only a demo behavior; hook it to your backend/service later
  form.reset();
  formNote.textContent = `Thanks, ${name}! Message captured (demo). Connect this to an email service.`;
});

// ===== Back to top show/hide =====
const toTop = $("#toTop");
window.addEventListener("scroll", () => {
  const show = window.scrollY > 500;
  toTop.style.opacity = show ? "1" : "0";
  toTop.style.pointerEvents = show ? "auto" : "none";
});
toTop.style.opacity = "0";
toTop.style.pointerEvents = "none";

// ===== Resume button (placeholder) =====
$("#resumeBtn").addEventListener("click", (e) => {
  e.preventDefault();
  alert("Add your resume link (PDF) here.");
});
