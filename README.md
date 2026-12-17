# Sayan Thakur — Zoho Developer & CRM Consultant Portfolio

A personal portfolio and interactive resume web application for **Sayan Thakur** (*Zoho Developer | Zoho CRM Consultant | Techno-Functional Developer*), built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**.

---

## Features

- **Home (`/`)**: Hero overview, **Profile highlight** card, key metrics, Zoho stack strip, core capabilities, and 3 featured Zoho case studies.
- **About (`/about`)**: Professional summary, experience timeline (**TeckValley** & **SoftTech Institute of Education Technology**), education (**B.Tech CSBS – CGPA 8.08**, **Higher Secondary – WBCHSE**), languages, and certifications.
- **Skills (`/skills`)**: Categorised breakdown across **Zoho Applications**, **Programming & Frontend**, **API, Integration & Tools**, **Zoho Development & Reporting**, and the **Automation & CRM layer**.
- **Projects (`/projects` & `/projects/:slug`)**: Filterable showcase (`All`, `Zoho`, `Web`) with detailed case studies for **DidaPress**, **Service Request Management System**, and **Hope Bridge Foundation**, plus GitHub links for web projects.
- **Contact (`/contact`)**: Direct contact cards (WhatsApp, Email, Phone, GitHub, LinkedIn) and a contact form that formats the enquiry and opens WhatsApp (`+91 8420477615`) directly.
- **Resume PDF (`/resume.pdf`)**: One-click CV download from the navbar, hero, profile highlight card, and CTA section.
- **Light / Dark Theme**: Persistent theme switcher using `localStorage` (`st-theme`) with system preference fallback.

---

## Tech Stack

- **Framework**: React 19, React Router DOM 7
- **Language**: TypeScript 5.9
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`), CSS custom properties for light/dark themes
- **Animations & Icons**: Framer Motion, Lucide React
- **Build Tool**: Vite 7 with `vite-plugin-singlefile`

---

## Project Structure

```text
├── public/
│   ├── _redirects          # SPA fallback rules for static hosting (e.g. Netlify)
│   └── resume.pdf          # Downloadable 2-page CV
├── src/
│   ├── components/         # Navbar, Footer, ProjectCard, Reveal, SectionHeading, BrandIcons
│   ├── data/               # profile.js, experience.js, skills.js, projects.js (+ .d.ts)
│   ├── hooks/              # usePageMeta.ts
│   ├── pages/              # Home, About, Skills, Projects, ProjectDetail, Contact, NotFound
│   ├── theme/              # ThemeContext.tsx
│   ├── utils/              # cn.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Getting Started

### Prerequisites

- Node.js (v18+ recommended) and npm

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/sayanthakur007/Zoho_Portfolio.git
cd Zoho_Portfolio

# 2. Install dependencies
npm install

# 3. Start the local dev server
npm run dev
```

### Build & Preview

```bash
# Build production bundle into dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## Customisation

All portfolio content is centralised under `src/data/`:

- `src/data/profile.js` — Name, title, summary, contact details, WhatsApp number, education, languages, and hero stats.
- `src/data/experience.js` — Work experience timeline and certifications.
- `src/data/skills.js` — Skill groups and automation skills.
- `src/data/projects.js` — Zoho case studies and web projects.
- `public/resume.pdf` — Replace this file to update the downloadable CV.

---

## Contact

- **Email**: `sayanthakur11@gmail.com`
- **Phone / WhatsApp**: `+91 84204 77615`
- **LinkedIn**: [linkedin.com/in/sayan-thakur-98458a242](https://www.linkedin.com/in/sayan-thakur-98458a242/)
- **GitHub**: [github.com/sayanthakur007](https://github.com/sayanthakur007)
