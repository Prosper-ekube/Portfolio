# Portfolio

A personal portfolio showcasing my work, technical skills, and experience as a Software Engineer.

[Live Demo](#) · [GitHub Repository](#) · [Contact](#)

---

## Highlights

- **Personal introduction** — Learn about my background, interests, and approach to software engineering.
- **Project showcase** — Explore selected projects, their technologies, features, and implementation details.
- **Technical skills** — An overview of the technologies, frameworks, and tools I work with.
- **Experience** — A summary of my professional experience and relevant work.
- **Responsive design** — An interface designed to work across desktop, tablet, and mobile devices.
- **Contact and résumé** — Direct links to get in touch and access my résumé.

## Overview

This portfolio is my personal space on the web for presenting the software I build, the technologies I work with, and the experience I have gained along the way.

I am a frontend-focused Software Engineer with experience building responsive web applications and working across the frontend and backend. My work spans personal projects, collaborative development, and client projects, using technologies such as React, TypeScript, JavaScript, Python, and Django.

The portfolio brings these projects and experiences together in one place, providing a closer look at both the finished products and the engineering behind them.

### About the Author

I'm **Prosper Ekube**, a Software Engineer interested in building useful, well-structured, and intuitive software.

My primary focus is frontend development, particularly creating clean user interfaces and reliable web experiences. I also work with backend technologies, which allows me to contribute across different parts of an application.

- **Portfolio:** [Live Website](#)
- **GitHub:** [GitHub Profile](#)
- **Email:** [Contact Me](mailto:prosperekube@gmail.com)

## Preview

<!-- PLace screenshot of portfolio here -->

![Portfolio Preview](#)

## Built With

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Type safety |
| Vite | Development server and build tooling |
| Tailwind CSS | Styling and responsive layouts |
| Framer Motion | Animations and transitions |
| React Router | Client-side routing |
| Lucide React | Icons |

## Getting Started

You can run the portfolio locally by following the instructions below.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm (included with Node.js)
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/Portfolio.git
   ```

2. Navigate into the project directory:

   ```bash
   cd Portfolio
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

### Production Build

To create an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

```text
portfolio/
├── public/
│   └── documents/
│       └── Prosper-Ekube-Software-Engineer-CV.pdf
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── layouts/
│   ├── pages/
│   │   ├── home/
│   │   │   └── sections/
│   │   ├── about/
│   │   ├── projects/
│   │   ├── project-details/
│   │   ├── contact/
│   │   ├── resume/
│   │   └── not-found/
│   ├── styles/
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Customization

Most of the portfolio's content is managed through the data files in `src/data/`.

| File | Description |
|---|---|
| `PersonalInfo.ts` | Personal details, contact information, portrait, and résumé path |
| `Projects.ts` | Project information, descriptions, technologies, and links |
| `Skills.ts` | Technical skills and categories |
| `Experience.ts` | Professional and relevant experience |
| `SocialLinks.ts` | Social media and professional profile links |
| `Navigation.ts` | Website navigation items |

Update these files to change the portfolio content without having to modify the page components.

### Personal Assets

- **Portrait:** Set the portrait URL in `PersonalInfo.ts`. The portrait is displayed in the About section.
- **Project images:** Provide the relevant image URLs in `Projects.ts`.
- **Résumé:** Place your résumé at `public/documents/Prosper-Ekube-Software-Engineer-CV.pdf`, or update the configured résumé path.

## 🌐 Deployment

The portfolio can be deployed on platforms that support Vite applications, including:

- [Vercel](https://vercel.com/)
- [Netlify](https://www.netlify.com/)

Connect the repository, install dependencies, and use the following build settings:

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Output directory | `dist` |
| Install command | `npm install` |

## Feedback

Suggestions, feedback, and opportunities to collaborate are welcome.

If you have a question about a project or would like to discuss working together, feel free to reach out through the contact details on the portfolio.

## License

This repository contains my personal portfolio. Please contact me before reusing substantial portions of its design, content, or implementation.