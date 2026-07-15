# Reza Alfiansyah — Personal Portfolio

A modern, responsive personal portfolio presenting my background, technical skills, selected projects, experience, education, and professional certifications. The portfolio reflects my interest in building a career across **Data Analytics**, **Data Science**, and **Data Engineering**.

## About the Project

This website is designed as a focused professional profile rather than a generic portfolio template. Its visual language combines a clean editorial layout with data-inspired details while keeping the experience approachable, accessible, and easy to navigate.

The content is managed through a small central configuration in JavaScript, making projects, skills, links, and certifications straightforward to maintain without adding a framework or build system.

## Highlights

- Fully responsive layout for desktop, tablet, and mobile devices
- Light and dark themes with the selected preference stored locally
- Filterable project collection for machine learning, NLP, and web projects
- Dynamically rendered skills, projects, and certifications
- Watermarked certificate previews displayed directly inside an accessible modal
- Keyboard-friendly navigation and reduced-motion support
- Client-side contact form validation
- Semantic HTML and accessibility-oriented labels

## Technology Stack

- **HTML5** — semantic page structure and accessible content
- **CSS3** — responsive layout, custom design system, themes, and motion
- **JavaScript** — dynamic content, filtering, certificate previews, and interactions
- **Google Fonts** — Manrope, Newsreader, and DM Mono

No framework, package manager, or build process is required.

## Project Structure

```text
Web-Portofolio/
├── assets/
│   ├── certificates/
│   │   └── previews/        # Public, watermarked certificate images
│   └── Reza_Alfiansya_ATS.pdf
├── .private/
│   └── certificates/        # Original certificate PDFs; excluded from Git
├── .gitignore
├── index.html
├── script.js
├── style.css
└── README.md
```

## Running Locally

Clone or download this repository, open a terminal in the project directory, and start a simple local server:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in a browser.

Because this is a static website, it can also be hosted directly through services such as GitHub Pages, Netlify, or Vercel.

## Updating the Content

Most frequently updated information is stored in the `PORTFOLIO_DATA` object near the top of `script.js`:

- `links` contains the GitHub, LinkedIn, and CV paths.
- `skillGroups` defines the displayed skills.
- `projects` contains project descriptions, technologies, features, and repositories.
- `certifications` contains external credential links and local preview images.

General page copy, experience, education, and contact information can be updated in `index.html`. Visual styling and responsive behavior are located in `style.css`.

## Certificate Privacy

Original certificate PDFs are intentionally stored inside `.private/certificates/` and excluded through `.gitignore`. The public website only uses watermarked PNG previews from `assets/certificates/previews/`.

Before publishing changes, confirm that private files remain ignored:

```bash
git check-ignore -v .private/certificates/*
```

Do not add private certificates with `git add -f`. Watermarked previews are public assets and may still be viewed or captured by website visitors.

## Contact Form

The current form performs client-side validation only. It does **not** send or store submitted messages. A form service or backend endpoint must be connected before enabling message delivery.

## Contact

- **GitHub:** [Rezaalfiah](https://github.com/Rezaalfiah)
- **LinkedIn:** [Reza Alfiansyah](https://www.linkedin.com/in/reza-alfiansyah-1310831b9/)
- **Email:** [rezaalfiansyah36@gmail.com](mailto:rezaalfiansyah36@gmail.com)

---

Built and maintained by **Reza Alfiansyah**.
