"use strict";

/* Update portfolio content and placeholder links from this central configuration. */
const PORTFOLIO_DATA = {
  cvReady: true,
  links: {
    github: "https://github.com/Rezaalfiah",
    linkedin: "https://www.linkedin.com/in/reza-alfiansyah-1310831b9/",
    cv: "assets/Reza_Alfiansya_ATS.pdf"
  },
  skillGroups: [
    { title: "Programming Languages", skills: ["Python", "SQL", "JavaScript", "Go", "HTML", "CSS"] },
    { title: "Data & Machine Learning", skills: ["Pandas", "NumPy", "scikit-learn", "TensorFlow", "Keras", "Data Cleaning", "Data Preprocessing", "Exploratory Data Analysis", "Regression", "Classification", "Model Evaluation", "Deep Learning"] },
    { title: "Natural Language Processing", skills: ["Natural Language Processing", "Named Entity Recognition", "BIO Tagging", "Sequence Labeling", "BiLSTM", "Naive Bayes", "Tokenization"] },
    { title: "Web & Database Foundations", skills: ["Flask", "MySQL", "SQL Server Fundamentals", "Database Management Systems", "Responsive Web Development"] },
    { title: "Development Tools", skills: ["Git", "GitHub", "Visual Studio Code", "Google Colab", "Jupyter Notebook"] }
  ],
  projects: [
    {
      title: "Named Entity Recognition for Indonesian Herbal Research",
      description: "An end-to-end Named Entity Recognition system developed to identify important entities in Indonesian herbal research abstracts.",
      categories: ["ml", "nlp", "web"],
      badge: "Final-Year Project",
      technologies: ["Python", "TensorFlow/Keras", "scikit-learn", "Flask", "BiLSTM", "Naive Bayes", "BIO Tagging", "HTML", "CSS"],
      features: [
        "Curated and cleaned an Indonesian BIO-tagged dataset.",
        "Identified eight entity categories: HERB, BODY_PART, DISEASE, EFFECT, METHOD, POPULATION, TREATMENT, and COMPOUND.",
        "Developed a BiLSTM sequence-labeling model with Naive Bayes as a baseline.",
        "Implemented tokenization, preprocessing, BIO-sequence correction, and model evaluation.",
        "Built a Flask interface for journal metadata, abstracts, entity highlights, and token-level predictions."
      ],
      github: "https://github.com/Rezaalfiah/Ner-Skripsi",
      githubLabel: "GitHub Repository",
      details: false
    },
    {
      title: "House Price Prediction",
      description: "A machine learning regression project for estimating house prices using structured housing data.",
      categories: ["ml"],
      technologies: ["Python", "Pandas", "NumPy", "scikit-learn", "Linear Regression", "Matplotlib"],
      features: [
        "Cleaned data and handled missing values.",
        "Prepared features for model training and prediction.",
        "Evaluated results using MAE and MSE.",
        "Visualized prediction results for interpretation."
      ],
      github: "https://github.com/Rezaalfiah/portolsp"
    },
    {
      title: "Fashion-MNIST Image Classification",
      description: "A deep learning image-classification project for recognizing ten categories of fashion products.",
      categories: ["ml"],
      technologies: ["Python", "TensorFlow", "Keras", "Convolutional Neural Network", "Matplotlib"],
      features: [
        "Normalized and preprocessed image data.",
        "Developed a convolutional neural network.",
        "Created a training and validation workflow.",
        "Evaluated classifications and visualized predictions."
      ],
      github: ""
    },
    {
      title: "Web Portfolio & CRUD Application",
      description: "A web application with authentication and database-based data management.",
      categories: ["web"],
      technologies: ["HTML", "CSS", "PHP", "MySQL"],
      features: [
        "Implemented user registration and login.",
        "Added password hashing and session management.",
        "Built create, read, update, and delete operations.",
        "Integrated MySQL with a responsive user interface."
      ],
      github: "https://github.com/Rezaalfiah/Ujian-Pweb"
    }
  ],
  certifications: [
    { title: "Building Trustworthy AI Enterprise Solutions", url: "https://www.credly.com/badges/f03591e8-3231-4f91-97a5-40d2ec85b3df/linked_in_profile" },
    { title: "Machine Learning for Data Science Projects", url: "https://www.credly.com/badges/63eae8bb-3708-44ea-8d39-66050634b701/linked_in_profile" },
    { title: "Getting Started with Enterprise-Grade AI", url: "https://www.credly.com/badges/b9e94946-951b-4ab4-9a84-d821305014bf/linked_in_profile" },
    { title: "Python for Data Science", url: "https://courses.cognitiveclass.ai/certificates/3f7ec890e6af49918e36972de8ad8f92" },
    { title: "Intro to UI/UX", url: "https://badgr.com/public/assertions/8fnYl9bAQUylh9LTRSyM0A?identity__email=rezaalfiansyah36@gmail.com" },
    { title: "FUNDAMENTAL DBMS", previewPages: ["assets/certificates/previews/fundamental-dbms-1.png", "assets/certificates/previews/fundamental-dbms-2.png"] },
    { title: "FUNDAMENTAL WEB PROGRAMMING", previewPages: ["assets/certificates/previews/fundamental-web-programming-1.png", "assets/certificates/previews/fundamental-web-programming-2.png"] },
    { title: "GO-LANG FOR INTERMEDIATE", previewPages: ["assets/certificates/previews/go-lang-intermediate-1.png", "assets/certificates/previews/go-lang-intermediate-2.png"] },
    { title: "GO-LANG FOR BEGINNER", previewPages: ["assets/certificates/previews/go-lang-beginner-1.png", "assets/certificates/previews/go-lang-beginner-2.png"] },
    { title: "JavaScript Programming Language Fundamental", previewPages: ["assets/certificates/previews/javascript-programming-language-fundamental-1.png", "assets/certificates/previews/javascript-programming-language-fundamental-2.png"] },
    { title: "SQL SERVER FOR INTERMEDIATE", previewPages: ["assets/certificates/previews/sql-server-intermediate-1.png", "assets/certificates/previews/sql-server-intermediate-2.png"] },
    { title: "SQL SERVER FOR BEGINNER", previewPages: ["assets/certificates/previews/sql-server-beginner-1.png", "assets/certificates/previews/sql-server-beginner-2.png"] }
  ]
};

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const root = document.documentElement;
const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const themeButton = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const backToTop = document.querySelector(".back-to-top");
const toast = document.querySelector("#toast");
let toastTimer;

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("visible");
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 3600);
}

function applyConfiguredLinks() {
  document.querySelectorAll(".github-link").forEach((link) => { link.href = PORTFOLIO_DATA.links.github; });
  document.querySelectorAll(".linkedin-link").forEach((link) => { link.href = PORTFOLIO_DATA.links.linkedin; });
  document.querySelectorAll(".cv-link").forEach((link) => { link.href = PORTFOLIO_DATA.links.cv; });
}

function renderSkills() {
  const grid = document.querySelector("#skills-grid");
  const fragment = document.createDocumentFragment();

  PORTFOLIO_DATA.skillGroups.forEach((group, index) => {
    const article = document.createElement("article");
    article.className = "skill-group reveal";
    const chips = group.skills.map((skill) => `<li class="skill-chip">${skill}</li>`).join("");
    article.innerHTML = `
      <div class="skill-group-header">
        <span class="skill-group-index">0${index + 1}</span>
        <h3>${group.title}</h3>
      </div>
      <ul class="skill-list" aria-label="${group.title}">${chips}</ul>
    `;
    fragment.appendChild(article);
  });

  grid.appendChild(fragment);
}

function renderProjects() {
  const grid = document.querySelector("#projects-grid");
  const fragment = document.createDocumentFragment();

  PORTFOLIO_DATA.projects.forEach((project, index) => {
    const article = document.createElement("article");
    article.className = `project-card reveal${index === 0 ? " featured-project" : ""}`;
    article.dataset.categories = project.categories.join(" ");
    const tech = project.technologies.map((item) => `<span class="tech-chip">${item}</span>`).join("");
    const features = project.features.map((item) => `<li>${item}</li>`).join("");
    const detailsButton = project.details
      ? `<button class="project-link project-details" type="button" data-project="${index}">View Details <span aria-hidden="true">＋</span></button>`
      : "";

    article.innerHTML = `
      <div class="project-top">
        <span class="project-number">PROJECT / 0${index + 1}</span>
        ${project.badge ? `<span class="project-badge">${project.badge}</span>` : ""}
      </div>
      <h3>${project.title}</h3>
      <p class="project-description">${project.description}</p>
      <div class="tech-list" aria-label="Technologies used">${tech}</div>
      <ul class="project-features">${features}</ul>
      <div class="project-actions">
        <a class="project-link placeholder-link" href="${project.github}" data-placeholder="true">${project.githubLabel || "GitHub"} <span aria-hidden="true">↗</span></a>
        ${detailsButton}
      </div>
    `;
    fragment.appendChild(article);
  });

  grid.appendChild(fragment);
}

function renderCertifications() {
  const grid = document.querySelector("#certification-grid");
  const fragment = document.createDocumentFragment();

  PORTFOLIO_DATA.certifications.forEach((certificate, index) => {
    const article = document.createElement("article");
    article.className = "cert-card reveal";
    const usesPreview = Boolean(certificate.previewPages);
    const action = usesPreview
      ? `<button class="cert-link certificate-preview-button" type="button" data-certificate-index="${index}">Preview certificate <span aria-hidden="true">↗</span></button>`
      : `<a class="cert-link placeholder-link" href="${certificate.url}" data-placeholder="true" target="_blank" rel="noopener noreferrer">View credential <span aria-hidden="true">↗</span></a>`;
    article.innerHTML = `
      <div class="cert-top"><span class="cert-icon">${usesPreview ? "VIEW" : "↗"}</span><span>${usesPreview ? "PREVIEW" : "CREDENTIAL"} / ${String(index + 1).padStart(2, "0")}</span></div>
      <h3>${certificate.title}</h3>
      ${action}
    `;
    fragment.appendChild(article);
  });

  grid.appendChild(fragment);
}

function initializeCertificatePreview() {
  const dialog = document.querySelector("#certificate-dialog");
  const dialogTitle = document.querySelector("#certificate-dialog-title");
  const dialogPages = document.querySelector("#certificate-dialog-pages");
  const closeButton = document.querySelector("#certificate-dialog-close");

  document.querySelectorAll(".certificate-preview-button").forEach((button) => {
    button.addEventListener("click", () => {
      const certificate = PORTFOLIO_DATA.certifications[Number(button.dataset.certificateIndex)];

      dialogTitle.textContent = certificate.title;
      dialogPages.replaceChildren();
      certificate.previewPages.forEach((pagePath, pageIndex) => {
        const page = document.createElement("img");
        page.src = pagePath;
        page.alt = `${certificate.title} certificate, page ${pageIndex + 1}`;
        page.loading = pageIndex === 0 ? "eager" : "lazy";
        page.decoding = "async";
        dialogPages.appendChild(page);
      });
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    });
  });

  function closeDialog() {
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
    dialogPages.replaceChildren();
  }

  closeButton.addEventListener("click", closeDialog);
  dialog.addEventListener("click", (event) => { if (event.target === dialog) closeDialog(); });
}

function initializePlaceholderLinks() {
  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-placeholder='true']");
    if (!link) return;

    const href = link.getAttribute("href") || "";
    const isPlaceholder = link.classList.contains("cv-link")
      ? !PORTFOLIO_DATA.cvReady
      : href.includes("replace-with") || href.includes("your-username") || href.includes("your-profile");

    if (!isPlaceholder) return;
    event.preventDefault();
    const message = link.classList.contains("cv-link")
      ? "CV placeholder: add the PDF, then set cvReady to true in PORTFOLIO_DATA."
      : "Placeholder link: update this URL in PORTFOLIO_DATA inside script.js.";
    showToast(message);
  });
}

function initializeMenu() {
  function closeMenu() {
    menuButton.classList.remove("active");
    navMenu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
    document.body.style.overflow = "";
  }

  menuButton.addEventListener("click", () => {
    const open = !navMenu.classList.contains("open");
    menuButton.classList.toggle("active", open);
    navMenu.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    document.body.style.overflow = open ? "hidden" : "";
  });

  document.querySelectorAll(".nav-link").forEach((link) => link.addEventListener("click", closeMenu));
  window.addEventListener("resize", () => { if (window.innerWidth > 900) closeMenu(); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeMenu(); });
}

function initializeTheme() {
  const storedTheme = localStorage.getItem("portfolio-theme");
  const preferredTheme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  const startingTheme = storedTheme || preferredTheme;

  function setTheme(theme) {
    root.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
    themeIcon.textContent = theme === "dark" ? "☼" : "☾";
    themeButton.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    document.querySelector("meta[name='theme-color']").content = theme === "dark" ? "#0d0f0f" : "#f2efe6";
  }

  setTheme(startingTheme);
  themeButton.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));
}

function initializeScrollBehavior() {
  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll(".nav-link")];

  const activeSectionObserver = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;
    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${visible.target.id}`;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }, { rootMargin: "-30% 0px -55%", threshold: [0, 0.2, 0.5] });

  sections.forEach((section) => activeSectionObserver.observe(section));

  window.addEventListener("scroll", () => {
    const scrolled = window.scrollY > 24;
    header.classList.toggle("scrolled", scrolled);
    backToTop.classList.toggle("visible", window.scrollY > 650);
  }, { passive: true });

  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));
}

function initializeReveal() {
  const revealItems = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -45px" });

  revealItems.forEach((item) => revealObserver.observe(item));
}

function initializeProjectFilters() {
  const buttons = document.querySelectorAll(".filter-button");
  const projects = document.querySelectorAll(".project-card");
  const visibleCount = document.querySelector("#visible-count");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      let count = 0;

      buttons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });

      projects.forEach((project) => {
        const matches = filter === "all" || project.dataset.categories.split(" ").includes(filter);
        project.classList.toggle("hidden", !matches);
        if (matches) count += 1;
      });

      visibleCount.textContent = String(count).padStart(2, "0");
    });
  });

  document.querySelectorAll(".project-details").forEach((button) => {
    button.addEventListener("click", () => {
      showToast("Project details are summarized in this card. Add a case-study URL when the full write-up is ready.");
    });
  });
}

function initializeForm() {
  const form = document.querySelector("#contact-form");
  const formStatus = document.querySelector("#form-status");
  const fields = [...form.querySelectorAll("input, textarea")];

  function validateField(field) {
    const error = document.querySelector(`#${field.id}-error`);
    let message = "";
    const value = field.value.trim();

    if (!value) message = `${field.labels[0].textContent} is required.`;
    else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = "Enter a valid email address.";
    else if (field.id === "message" && value.length < 20) message = "Please enter at least 20 characters.";

    field.setAttribute("aria-invalid", String(Boolean(message)));
    field.setAttribute("aria-describedby", `${field.id}-error`);
    error.textContent = message;
    return !message;
  }

  fields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") validateField(field);
      formStatus.textContent = "";
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const valid = fields.map(validateField).every(Boolean);

    if (!valid) {
      formStatus.textContent = "Please review the highlighted fields.";
      const firstInvalid = form.querySelector("[aria-invalid='true']");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    formStatus.textContent = "Your message is valid, but this form has not sent it. Connect an email service or backend to enable delivery.";
    showToast("Form validated successfully — no message was sent yet.");
  });
}

function initializePortfolio() {
  applyConfiguredLinks();
  renderSkills();
  renderProjects();
  renderCertifications();
  initializeCertificatePreview();
  initializePlaceholderLinks();
  initializeMenu();
  initializeTheme();
  initializeScrollBehavior();
  initializeReveal();
  initializeProjectFilters();
  initializeForm();
}

initializePortfolio();
