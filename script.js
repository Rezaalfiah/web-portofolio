"use strict";

/* Project IDs also link each skill group to work that uses those tools. */
const PORTFOLIO_DATA = {
  skillGroups: [
    {
      title: "SQL & reporting",
      skills: ["Google BigQuery", "SQL", "Google Sheets", "Google Slides", "Basic Excel"],
      practice: "I check source records, write grouped queries and use pivot tables to compare markets.",
      project: "sales"
    },
    {
      title: "Exploratory analysis",
      skills: ["Python", "pandas", "NumPy", "Seaborn", "Matplotlib", "Streamlit", "Jupyter", "Google Colab"],
      practice: "I use plots to check distributions and flag unusual values before fitting a model.",
      project: "housing"
    },
    {
      title: "Machine learning & NLP",
      skills: ["scikit-learn", "TensorFlow", "Keras", "BIO tagging", "PyTorch", "NLTK"],
      practice: "I prepare labeled datasets and compare predictions with the original text to find where models disagree.",
      project: "herbal-ner"
    },
    {
      title: "Applications & databases",
      skills: ["Flask", "MySQL", "Docker", "Gunicorn", "Git", "GitHub", "JavaScript", "HTML", "CSS", "PHP"],
      practice: "I connect web forms to database records and package model inference in Flask. My coursework also covers SQL Server and Go.",
      project: "inventory"
    }
  ],
  projects: [
    {
      id: "sales",
      title: "Sales across markets",
      type: "RevoU / July 2026",
      description: "I compared annual sales by country and product category, then presented three recommendations based on the patterns I found.",
      categories: ["analysis"],
      technologies: ["SQL", "BigQuery", "Google Sheets", "Google Slides"],
      features: [
        "I checked for missing values and validated sales entries before calculating annual totals in BigQuery.",
        "I used SQL to group records by product category and country, then built pivot tables and charts in Sheets to compare markets side by side."
      ]
    },
    {
      id: "housing",
      title: "House prices and floor area",
      type: "Dashboard / 2024",
      description: "I explored 545 housing records and built a Streamlit dashboard to compare sale prices with estimates based on property size.",
      categories: ["analysis", "ml"],
      technologies: ["Python", "pandas", "Seaborn", "scikit-learn", "Streamlit"],
      features: [
        "I used histograms and box plots to inspect the data. The interquartile range rule flagged 15 unusual prices and 12 unusual property sizes.",
        "I fit a linear regression model and plotted its estimates against the actual prices on held-out records. The dashboard reports mean squared error and R²."
      ],
      github: "https://github.com/Rezaalfiah/portolsp"
    },
    {
      id: "herbal-ner",
      title: "Named entity recognition in Indonesian research",
      type: "Undergraduate thesis / 2026",
      description: "I built a Flask application that identifies eight types of entities in journal abstracts about ten medicinal plants. It highlights the terms in context and groups them by category.",
      results: "On 216 internal test sentences with 500 reference entities, BiLSTM scored 91.92% and Multinomial Naive Bayes scored 69.94% on entity-level micro F1.",
      categories: ["ml", "nlp", "web"],
      technologies: ["Python", "Flask", "TensorFlow", "scikit-learn", "Docker", "Gunicorn"],
      features: [
        "I manually tagged tokens using the BIO scheme and trained both models on the same data. I measured entity-level micro F1 before adding rules for phrases such as “ekstrak kunyit”.",
        "In the video, the models analyze an abstract about temulawak. The results include plant names, methods and treatments."
      ],
      github: "https://github.com/Rezaalfiah/Ner-Skripsi"
    },
    {
      id: "chatbot",
      title: "Intent classification for a chatbot",
      type: "Conversational NLP",
      description: "The chatbot identifies the intent behind a message, chooses a matching reply and records the exchange in MySQL.",
      categories: ["ml", "nlp", "web"],
      technologies: ["PyTorch", "NLTK", "Flask", "MySQL"],
      features: [
        "The text pipeline splits messages into tokens and converts them into a bag-of-words vector for a PyTorch network. A Flask endpoint returns the reply as JSON."
      ],
      github: "https://github.com/Rezaalfiah/chatbot-website"
    },
    {
      id: "fashion",
      title: "Fashion-MNIST image classification",
      type: "Computer vision",
      description: "I trained a convolutional neural network to sort grayscale clothing images into ten classes.",
      categories: ["ml"],
      technologies: ["Python", "TensorFlow", "Keras", "Matplotlib"],
      features: [
        "I normalized pixel values before training, monitored validation results and reviewed predictions alongside the original images."
      ]
    },
    {
      id: "inventory",
      title: "Inventory management",
      type: "Database application",
      description: "I built a web app for keeping product names, prices and stock quantities up to date in MySQL.",
      categories: ["web"],
      technologies: ["PHP", "MySQL", "HTML", "CSS"],
      features: [
        "I built registration and sign-in forms. Users can add, view, edit and delete product records."
      ],
      github: "https://github.com/Rezaalfiah/Ujian-Pweb"
    }
  ],
  certifications: [
    {
      title: "IT - AI Agent for Programming",
      detail: "Hacktiv8 Indonesia · Certificate and transcript",
      previewPages: [
        "assets/certificates/previews/hacktiv8-ai-agent-1.png",
        "assets/certificates/previews/hacktiv8-transcript-1.png",
        "assets/certificates/previews/hacktiv8-transcript-2.png"
      ],
      sizes: [[1750, 1238], [1238, 1750], [1238, 1750]],
      captions: ["Hacktiv8 certificate", "Student transcript · 1 of 2", "Project score · 2 of 2"]
    },
    {
      title: "Intro to Data Analytics",
      detail: "RevoU · July 2026",
      previewPages: ["assets/certificates/previews/revou-analytics-1.png"],
      sizes: [[1750, 1241]]
    },
    { title: "Building Trustworthy AI Enterprise Solutions", url: "https://www.credly.com/badges/f03591e8-3231-4f91-97a5-40d2ec85b3df/linked_in_profile" },
    { title: "Machine Learning for Data Science Projects", url: "https://www.credly.com/badges/63eae8bb-3708-44ea-8d39-66050634b701/linked_in_profile" },
    { title: "Getting Started with Enterprise-Grade AI", url: "https://www.credly.com/badges/b9e94946-951b-4ab4-9a84-d821305014bf/linked_in_profile" },
    { title: "Python for Data Science", url: "https://courses.cognitiveclass.ai/certificates/3f7ec890e6af49918e36972de8ad8f92" },
    { title: "Intro to UI/UX", url: "https://badges.parchment.com/public/assertions/8fnYl9bAQUylh9LTRSyM0A" },
    { title: "FUNDAMENTAL DBMS", previewPages: ["assets/certificates/previews/fundamental-dbms-1.png", "assets/certificates/previews/fundamental-dbms-2.png"] },
    { title: "FUNDAMENTAL WEB PROGRAMMING", previewPages: ["assets/certificates/previews/fundamental-web-programming-1.png", "assets/certificates/previews/fundamental-web-programming-2.png"] },
    { title: "GO-LANG FOR INTERMEDIATE", previewPages: ["assets/certificates/previews/go-lang-intermediate-1.png", "assets/certificates/previews/go-lang-intermediate-2.png"] },
    { title: "GO-LANG FOR BEGINNER", previewPages: ["assets/certificates/previews/go-lang-beginner-1.png", "assets/certificates/previews/go-lang-beginner-2.png"] },
    { title: "JavaScript Programming Language Fundamental", previewPages: ["assets/certificates/previews/javascript-programming-language-fundamental-1.png", "assets/certificates/previews/javascript-programming-language-fundamental-2.png"] },
    { title: "SQL SERVER FOR INTERMEDIATE", previewPages: ["assets/certificates/previews/sql-server-intermediate-1.png", "assets/certificates/previews/sql-server-intermediate-2.png"] },
    { title: "SQL SERVER FOR BEGINNER", previewPages: ["assets/certificates/previews/sql-server-beginner-1.png", "assets/certificates/previews/sql-server-beginner-2.png"] }
  ]
};

const { projects, skillGroups, certifications } = PORTFOLIO_DATA;
const root = document.documentElement;
const menu = document.querySelector("#nav-menu");
const menuToggle = document.querySelector(".menu-toggle");
const themeToggle = document.querySelector(".theme-toggle");
const projectGrid = document.querySelector("#projects-grid");
const filters = document.querySelectorAll("[data-filter]");

function tags(items) {
  return '<ul class="tags">' + items.map(item => `<li>${item}</li>`).join("") + "</ul>";
}

function renderSkills() {
  const grid = document.querySelector("#skills-grid");
  for (const group of skillGroups) {
    const project = projects.find(item => item.id === group.project);
    const article = document.createElement("article");
    article.innerHTML = `
      <h3>${group.title}</h3>
      <p>${group.practice}</p>
      ${tags(group.skills)}
      ${project ? `<a class="text-link" href="#${project.id}">${project.title}</a>` : ""}`;
    grid.append(article);
  }
  if (!grid.children.length) grid.textContent = "No skills listed yet.";
}

function renderProjects() {
  for (const project of projects) {
    const article = document.createElement("article");
    article.id = project.id;
    article.tabIndex = -1;
    article.innerHTML = `
      <div class="project-body">
        <p class="label">${project.type}</p>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        ${project.results ? `<p class="result">${project.results}</p>` : ""}
        ${tags(project.technologies)}
        <div class="project-actions">
          <button type="button" class="text-link" aria-expanded="false" aria-controls="${project.id}-details">Project notes</button>
          ${project.github ? `<a class="text-link" href="${project.github}" target="_blank" rel="noopener noreferrer">GitHub repository</a>` : ""}
        </div>
        <div id="${project.id}-details" hidden>${project.features.map(note => `<p>${note}</p>`).join("")}</div>
      </div>`;
    if (project.id === "herbal-ner") {
      article.append(document.querySelector("#thesis-demo").content.cloneNode(true));
    }
    const button = article.querySelector("button");
    const notes = article.querySelector("[hidden]");
    button.addEventListener("click", () => {
      notes.hidden = !notes.hidden;
      button.setAttribute("aria-expanded", String(!notes.hidden));
    });
    projectGrid.append(article);
  }
  if (!projects.length) projectGrid.textContent = "No projects listed yet.";
}

function filterProjects(category) {
  filters.forEach(button => button.setAttribute("aria-pressed", String(category === button.dataset.filter)));
  let count = 0;
  for (const project of projects) {
    const visible = category === "all" || project.categories.includes(category);
    const article = document.getElementById(project.id);
    if (!visible) article.querySelector("video")?.pause();
    article.hidden = !visible;
    if (visible) count++;
  }
  const status = document.querySelector("#visible-count");
  status.classList.toggle("sr-only", count > 0 || !projects.length);
  status.textContent = count ? `${count} projects shown` : "No matching projects.";
}

// A link in Skills can point to a project hidden by the last filter.
function revealTarget(hash) {
  const target = document.getElementById(hash.slice(1));
  if (target?.parentElement === projectGrid && target.hidden) {
    filterProjects("all");
    return true;
  }
  return false;
}

function initializePortfolioLinks() {
  filters.forEach(button => button.addEventListener("click", () => filterProjects(button.dataset.filter)));
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", () => revealTarget(link.hash));
  });
  const followHash = () => {
    if (revealTarget(location.hash)) document.getElementById(location.hash.slice(1)).scrollIntoView();
  };
  window.addEventListener("hashchange", followHash);
  followHash();
}

function initializeCertificates() {
  const grid = document.querySelector("#certification-grid");
  const dialog = document.querySelector("#certificate-dialog");
  const pages = document.querySelector("#certificate-pages");
  const close = dialog.querySelector("button");

  function preview(certificate) {
    document.querySelector("#certificate-title").textContent = certificate.title;
    pages.replaceChildren();
    if (!certificate.previewPages.length) pages.textContent = "No preview pages available.";
    for (const [i, src] of certificate.previewPages.entries()) {
      const frame = document.createElement("div");
      const status = document.createElement("p");
      status.setAttribute("role", "status");
      status.textContent = `Loading page ${i + 1}…`;
      const image = new Image(...(certificate.sizes?.[i] ?? [1191, 1684]));
      const caption = certificate.captions?.[i];
      if (caption) {
        const heading = document.createElement("h3");
        heading.textContent = caption;
        frame.append(heading);
      }
      image.alt = `${certificate.title}, ${caption || "page " + (i + 1)}`;
      image.decoding = "async";
      image.onload = () => status.remove();
      image.onerror = () => {
        image.remove();
        status.textContent = `Page ${i + 1} could not load. Close the preview and try again.`;
      };
      frame.append(status, image);
      pages.append(frame);
      image.src = src;
    }
    dialog.showModal();
    pages.scrollTop = 0;
  }

  for (const certificate of certifications) {
    const control = document.createElement(certificate.url ? "a" : "button");
    if (certificate.url) {
      control.href = certificate.url;
      control.target = "_blank";
      control.rel = "noopener noreferrer";
    } else {
      control.type = "button";
      control.setAttribute("aria-haspopup", "dialog");
      control.addEventListener("click", () => preview(certificate));
    }
    control.innerHTML = `<span>${certificate.title}${certificate.detail ? `<small>${certificate.detail}</small>` : ""}</span>
      <span>${certificate.url ? 'Credential <span aria-hidden="true">↗</span>' : "Preview"}</span>`;
    grid.append(control);
  }
  if (!grid.children.length) grid.textContent = "No certificates listed yet.";
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => pages.replaceChildren());
}

function initializeTheme() {
  function apply(theme) {
    root.dataset.theme = theme;
    themeToggle.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} theme`);
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue("--bg").trim();
  }
  let initial = "light";
  try {
    if (localStorage.getItem("portfolio-theme") === "dark") initial = "dark";
  } catch { /* Storage may be unavailable in a local file. */ }
  apply(initial);
  themeToggle.addEventListener("click", () => {
    apply(root.dataset.theme === "dark" ? "light" : "dark");
    try {
      localStorage.setItem("portfolio-theme", root.dataset.theme);
    } catch { /* Keep the current page usable without saving a preference. */ }
  });
}

function initializeNavigation() {
  function setOpen(open) {
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  }
  menuToggle.addEventListener("click", () => setOpen(menuToggle.getAttribute("aria-expanded") !== "true"));
  function dismiss(event) {
    if (!menuToggle.contains(event.target) && !menu.contains(event.target)) setOpen(false);
  }
  document.addEventListener("click", dismiss);
  document.addEventListener("focusin", dismiss);
  menu.addEventListener("click", event => {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      menuToggle.focus();
    }
  });
  window.matchMedia("(max-width: 1040px)").addEventListener("change", () => setOpen(false));

  const brand = document.querySelector(".site-header .brand");
  const back = document.querySelector(".back-to-top");
  const links = Array.from(menu.querySelectorAll("a"));
  const sections = links.map(link => document.querySelector(link.hash));
  let active;
  function track() {
    const bottom = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
    let index = 0;
    sections.forEach((section, i) => {
      if (bottom || section.getBoundingClientRect().top <= 105) index = i;
    });
    if (active !== links[index]) {
      menu.querySelector("[aria-current]")?.removeAttribute("aria-current");
      active = links[index];
      active.setAttribute("aria-current", "location");
    }
    const scrolled = window.scrollY >= 600;
    if (back.hidden === scrolled) {
      back.hidden = !scrolled;
      brand.toggleAttribute("data-scrolled", scrolled);
      brand.setAttribute("aria-label", scrolled ? "Reza Alfiansyah, back to top" : "Reza Alfiansyah, home");
    }
  }
  window.addEventListener("scroll", track, { passive: true });
  new ResizeObserver(track).observe(document.body);
  track();
}

function initializeDemo() {
  const trigger = document.querySelector(".highlight");
  const video = projectGrid.querySelector("video");
  if (!video) {
    trigger.hidden = true;
    return;
  }
  const error = document.querySelector(".video-error");
  const onError = () => { error.hidden = false; };
  video.addEventListener("error", onError);
  video.querySelector("source:last-of-type").addEventListener("error", onError);
  video.addEventListener("playing", () => { error.hidden = true; });
  trigger.addEventListener("click", () => {
    revealTarget("#herbal-ner");
    video.scrollIntoView({ block: "center" });
    video.focus({ preventScroll: true });
    video.play().catch(reason => {
      if (reason.name !== "AbortError") onError();
    });
  });
}

initializeTheme();
renderSkills();
renderProjects();
initializePortfolioLinks();
initializeCertificates();
initializeNavigation();
initializeDemo();
