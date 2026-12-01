# 🧑‍💻 Danyil Podliesovskyi — Developer Portfolio

Personal portfolio website built with **React**, **TypeScript**, **Tailwind CSS** and **Framer Motion**. Presents my background, technical stack, full-stack and frontend projects (`TaskFlow`, `Roast & Bean`, `Banking Company`, `Online Platform`), and an interactive contact form.

[![Live Demo](https://img.shields.io/badge/demo-online-brightgreen?style=for-the-badge&logo=netlify)](https://portfolio165.netlify.app/)<img width="1895" height="891" alt="Снимок экрана 2026-12-01 172158" src="https://github.com/user-attachments/assets/76de89e1-ad32-4d79-98d4-2fe439fbf949" />


> ✉️ Open to junior full-stack roles, internships, and freelance web development projects.

---

## Tech Stack

**Frontend**
- **Framework:** React (TypeScript), Vite
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion (`FadeIn` reveal wrappers and interactive hover states)
- **Icons:** Lucide React, React Icons

**Contact & Integrations**
- **Contact Form:** Custom email submission flow (`ContactForm` component)
- **Profile Data:** Centralized configuration (`src/data/profile.ts`)

**Quality & Hosting**
- **Version Control:** Git, GitHub
- **Hosting:** Netlify

---

## Sections & Features

### Header & Hero
- **Sticky Navigation:** quick anchor jumps to `#about`, `#skills`, `#projects`, and `#contact`
- **Mobile Menu:** smooth collapsible drawer with toggle state and auto-close on link selection
- **Hero Callouts:** direct CTAs (`View my work`, `Get in touch`) and quick links to GitHub, LinkedIn, and email

### About Me
- **Overview:** summary of hands-on full-stack experience from database schema to UI
- **What I Offer:** full-stack web apps, REST APIs with auth/validation/tests, responsive React UIs, bug fixing/refactoring, and deployment setup
- **Core Stack & Role Cards:** clean breakdown across Frontend, Backend, Testing & Deployment, and Way of Working

### Skills & Technologies
- **Categorized Stack:** grouped into **Frontend**, **Backend**, **Database**, and **Testing & Tools**
- **Currently Learning:** highlights ongoing growth areas (`Python`, `DevOps`, `C++`)

### Featured Projects
- **Full-Stack & Frontend Cards:** project cards with preview screenshots, role badges (`Full stack` / `Frontend`), concise descriptions, tech tags, GitHub repository links, and live demo links

### Contact & Footer
- **Contact Details:** direct `mailto` link, location block, social links, and an interactive message form
- **Footer:** brand mark, quick navigation links, social icons, and dynamic copyright year

---

## Project Structure

```text
portfolio/
├── public/
│   └── imgProject/        # project preview screenshots
├── src/
│   ├── components/
│   │   ├── Animate/       # Framer Motion wrappers (FadeIn)
│   │   ├── Form/          # contact form component (FormEmail)
│   │   ├── Header.tsx
│   │   ├── AboutMe.tsx
│   │   ├── Skills.tsx
│   │   ├── FeaturedProjects.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── data/
│   │   └── profile.ts     # name, email, location, GitHub and LinkedIn URLs
│   ├── App.tsx
│   └── main.tsx
└── index.html]


<img width="1895" height="891" alt="Снимок экрана 2026-12-01 172158" src="https://github.com/user-attachments/assets/5300f9f8-23fc-4bf5-8b13-efe857966476" />
