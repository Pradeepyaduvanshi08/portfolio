// =========================================================
// EDIT YOUR PORTFOLIO CONTENT HERE
// Add or remove project objects and certificate objects below.
// Use image paths relative to index.html, e.g. images/projects/my-project.jpg
// =========================================================

const projects = [
  {
    title: "Groq AI Bot",
    description: "An AI chatbot that answers user questions in real time using the Groq API. Built to give quick responses through a simple chat interface.",
    technologies: ["AI / LLM", "Groq API", "JavaScript", "Web Development"],
    image: "images/projects/grq-ai-bot.jpg",
    live: "https://groq-ai-chattbot.onrender.com",      
    github: "https://github.com/campus18/grq-ai-bot"
  },
  {
    title: "Zerodha Trading Platform Clone",
    description: "A learning project inspired by Zerodha, with a trading dashboard to view holdings, positions and watchlist, and to place demo orders.",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    image: "images/projects/zerodha-clone.jpg",
    live: "https://zerodha-clone-seven-psi.vercel.app/",    
      github: "https://github.com/campus18/zerodha-clone"
  },
  {
    title: "CBT Examination System",
    description: "An online MCQ test platform with timed exams, a question palette, Mark for Review, automatic scoring and an admin panel to manage questions and tests.",
    technologies: ["React", "Vite", "Python", "Django REST Framework", "SQLite"],
    image: "images/projects/cbt-exam-system.jpg",
    live: "https://pyverse-solutions.vercel.app/",       // Paste live demo URL
    github: "https://github.com/Pradeepyaduvanshi08/pyverse-solutions"      
  },
  {
    title: "Spam Detector",
    description: "A machine learning project that classifies messages as spam or not spam using text preprocessing and a trained classification model.",
    technologies: ["Python", "AI / ML", "Scikit-learn", "Pandas", "NLP"],
    image: "images/projects/spam-detector.jpg",
    github: "https://github.com/Pradeepyaduvanshi08/pyverse-solutions"      
  },
  {
    title: "Annual Product Sales Dashboard",
    description: "An interactive dashboard that analyses a year of product sales, showing monthly trends, top-selling products and total revenue through charts.",
    technologies: ["Power BI", "Excel", "Data Analysis", "Data Visualization"],
    image: "images/projects/sales-dashboard.jpg",
    live: "",       // Paste live demo URL
    github: ""      // Paste GitHub repo URL
  },
 
  
];

const certificates = [
  { title: "Certificate 07 — Add title", organization: "[Issuing organization]", year: "[Year]", image: "images/certificates/certificate-07.jpg" }
];

// Typing animation
const roleElement = document.getElementById("typedRole");
const roles = ["Software Developer", "Computer Science Teacher"];
let roleIndex = 0, charIndex = 0, deleting = false;
function typeRole() {
  const current = roles[roleIndex];
  roleElement.textContent = current.substring(0, charIndex);
  if (!deleting && charIndex < current.length) {
    charIndex++;
    setTimeout(typeRole, 85);
  } else if (!deleting) {
    deleting = true;
    setTimeout(typeRole, 1450);
  } else if (charIndex > 0) {
    charIndex--;
    setTimeout(typeRole, 42);
  } else {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeRole, 300);
  }
}
typeRole();

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
});
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});

// Active section in navbar
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-link");
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => sectionObserver.observe(section));

// Scroll reveal
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// Projects slider — responsive: 3 desktop, 2 tablet, 1 mobile
const projectTrack = document.getElementById("projectTrack");
const projectWindow = document.getElementById("projectWindow");
const sliderDots = document.getElementById("sliderDots");
const projectCount = document.getElementById("projectCount");
let currentPage = 0;
function projectCard(project) {
  const imageMarkup = project.image
    ? `<img class="project-image" src="${project.image}" alt="${project.title}" onerror="this.outerHTML='<div class=&quot;project-image-placeholder&quot;><i class=&quot;fa-solid fa-code&quot;></i></div>'">`
    : '<div class="project-image-placeholder"><i class="fa-solid fa-code"></i></div>';
  const tech = project.technologies.map(item => `<span>${item}</span>`).join("");
  const live = project.live ? `<a href="${project.live}" target="_blank" rel="noreferrer">Live Demo <i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : '<a class="disabled" href="#" aria-disabled="true">Live Demo</a>';
  const github = project.github ? `<a href="${project.github}" target="_blank" rel="noreferrer"><i class="fa-brands fa-github"></i> GitHub</a>` : '<a class="disabled" href="#" aria-disabled="true">GitHub</a>';
  return `<article class="project-card">${imageMarkup}<div class="project-content"><h3>${project.title}</h3><p>${project.description}</p><div class="tech-list">${tech}</div><div class="project-actions">${live}${github}</div></div></article>`;
}
projectTrack.innerHTML = projects.map(projectCard).join("");
function visibleCards() {
  if (window.innerWidth <= 720) return 1;
  if (window.innerWidth <= 950) return 2;
  return 3;
}
function totalPages() { return Math.max(1, Math.ceil(projects.length / visibleCards())); }
function renderSlider() {
  const pages = totalPages();
  currentPage = Math.min(currentPage, pages - 1);
  const card = projectTrack.querySelector(".project-card");
  if (!card) return;
  const gap = parseFloat(getComputedStyle(projectTrack).gap) || 0;
  const step = card.getBoundingClientRect().width + gap;
  projectTrack.style.transform = `translateX(${-currentPage * visibleCards() * step}px)`;
  sliderDots.innerHTML = Array.from({ length: pages }, (_, i) =>
    `<button class="slider-dot ${i === currentPage ? "active" : ""}" aria-label="Go to project page ${i + 1}" data-page="${i}"></button>`
  ).join("");
  projectCount.textContent = `${currentPage + 1} / ${pages}`;
  sliderDots.querySelectorAll("button").forEach(dot => dot.addEventListener("click", () => {
    currentPage = Number(dot.dataset.page); renderSlider();
  }));
}
document.getElementById("prevProject").addEventListener("click", () => {
  currentPage = (currentPage - 1 + totalPages()) % totalPages(); renderSlider();
});
document.getElementById("nextProject").addEventListener("click", () => {
  currentPage = (currentPage + 1) % totalPages(); renderSlider();
});
let touchStartX = 0;
projectWindow.addEventListener("touchstart", e => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
projectWindow.addEventListener("touchend", e => {
  const delta = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(delta) > 45) {
    currentPage = delta < 0 ? (currentPage + 1) % totalPages() : (currentPage - 1 + totalPages()) % totalPages();
    renderSlider();
  }
}, { passive: true });
window.addEventListener("resize", renderSlider);
renderSlider();

// Certificate gallery and popup
const certificateGrid = document.getElementById("certificateGrid");
certificateGrid.innerHTML = certificates.map((certificate, index) => `
  <button class="certificate-card reveal" type="button" data-index="${index}">
    <img src="${certificate.image}" alt="${certificate.title}" onerror="this.outerHTML='<div class=&quot;certificate-placeholder&quot;><i class=&quot;fa-solid fa-award&quot;></i></div>'">
    <div class="certificate-info"><h3>${certificate.title}</h3><p>${certificate.organization}</p><span>${certificate.year}</span></div>
  </button>`).join("");
certificateGrid.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));
const lightbox = document.getElementById("certificateLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
certificateGrid.addEventListener("click", event => {
  const card = event.target.closest(".certificate-card");
  if (!card) return;
  const certificate = certificates[Number(card.dataset.index)];
  lightboxImage.src = certificate.image;
  lightboxCaption.textContent = `${certificate.title} — ${certificate.organization} (${certificate.year})`;
  lightbox.classList.add("open");
});
function closeLightbox() { lightbox.classList.remove("open"); lightboxImage.src = ""; }
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
