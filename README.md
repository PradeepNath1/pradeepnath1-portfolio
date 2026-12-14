# PradeepNath1 | 3D Interactive Portfolio

![Portfolio](https://img.shields.io/badge/Portfolio-3D%20Interactive-2563EB?style=for-the-badge)
![React](https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-Build%20Tool-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-3D%20Graphics-black?style=for-the-badge&logo=threedotjs&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel&logoColor=white)

<p align="center">

  **Computer Engineer | Full-Stack Developer | Graphic Designer**

  A modern, interactive, responsive 3D personal portfolio showcasing my technical skills, creative work, software projects, research interests, achievements, and professional journey.

  **[Visit My Portfolio](https://pradeepnath.com.np)**

  **[GitHub Profile](https://github.com/PradeepNath1)**

</p>

---

## Table of Contents

1. [About the Project](#about-the-project)
2. [Project Vision](#project-vision)
3. [Key Features](#key-features)
4. [Technology Stack](#technology-stack)
5. [Project Architecture](#project-architecture)
6. [System Requirements](#system-requirements)
7. [Installation and Setup](#installation-and-setup)
8. [Running the Project](#running-the-project)
9. [Production Build](#production-build)
10. [Portfolio Customization](#portfolio-customization)
11. [3D Environment and Interaction](#3d-environment-and-interaction)
12. [Git and GitHub Workflow](#git-and-github-workflow)
13. [Deployment with Vercel](#deployment-with-vercel)
14. [Custom Domain Configuration](#custom-domain-configuration)
15. [GitHub Pages Deployment](#github-pages-deployment)
16. [Performance and Accessibility](#performance-and-accessibility)
17. [Troubleshooting](#troubleshooting)
18. [Future Development](#future-development)
19. [Contact](#contact)
20. [License](#license)

---

## About the Project

**PradeepNath1 Portfolio** is a personal portfolio website developed to establish a professional digital identity and showcase my journey in computer engineering, software development, design, and technology.

The website combines modern frontend development with interactive 3D graphics, smooth animations, responsive layouts, and a clean user interface.

Rather than presenting information through a traditional static portfolio, this project aims to create an engaging digital environment where visitors can explore my background, technical capabilities, projects, research, and professional interests.

The design follows a **Professional + Futuristic Hybrid** concept with a white, silver, and blue visual theme.

### Personal Identity

| Category | Information |
|---|---|
| Name | Pradeep Nath |
| Professional Headline | Computer Engineer |
| Additional Roles | Full-Stack Developer and Graphic Designer |
| Primary Interests | Software Engineering, Web Development, Technology and Design |
| Portfolio Website | https://pradeepnath.com.np |
| GitHub | https://github.com/PradeepNath1 |
| Location | Nepal |

## Project Vision

The main objective is to develop a professional digital portfolio that demonstrates both technical knowledge and creative capabilities.

The project focuses on:

- Establishing a professional online presence.
- Presenting technical skills and development experience.
- Showcasing software engineering projects.
- Demonstrating practical knowledge of modern web technologies.
- Presenting academic and research activities.
- Highlighting achievements and professional contributions.
- Providing a simple way for visitors to connect.
- Exploring the integration of interactive 3D graphics into modern web applications.

## Key Features

### 1. Interactive 3D Experience

- Three-dimensional graphics using Three.js.
- React integration through React Three Fiber.
- Interactive visual elements.
- Mouse-based object interaction.
- Smooth visual transitions.
- Futuristic digital presentation.

### 2. Modern User Interface

- Professional white, silver, and blue color scheme.
- Modern typography.
- Clean layouts.
- Responsive navigation.
- Consistent spacing and visual hierarchy.
- Smooth section transitions.

### 3. Responsive Design

The portfolio is designed to support:

- Desktop computers.
- Laptops.
- Tablets.
- Smartphones.

### 4. Personal Introduction

A dedicated section introducing my background, interests, technical journey, and professional goals.

### 5. Technical Skills

A structured presentation of programming languages, frameworks, development tools, and technical competencies.

### 6. Projects Showcase

A dedicated space for presenting software development projects, including their descriptions, technologies, repositories, and demonstrations.

### 7. Experience and Activities

A section highlighting academic activities, technical responsibilities, organizational involvement, and professional experience.

### 8. Research and Publications

A section for presenting research interests, academic work, technical reports, and research contributions.

### 9. Achievements and Recognition

A presentation of certificates, accomplishments, awards, and professional recognition.

### 10. Contact Information

A contact section that allows visitors to find professional contact details and connect through available communication platforms.

---

## Technology Stack

The project uses modern frontend technologies to create an interactive and maintainable web application.

| Technology | Purpose |
|---|---|
| React | Component-based user interface |
| Vite | Development server and build tool |
| JavaScript / TypeScript | Application programming |
| Three.js | 3D graphics rendering |
| React Three Fiber | React integration for Three.js |
| Drei | Reusable 3D components and helpers |
| Framer Motion | Animations and transitions |
| Lucide React | Icons and interface elements |
| HTML5 | Web application structure |
| CSS3 | Styling and responsive layouts |
| Git | Version control |
| GitHub | Source code management |
| Vercel | Application hosting and deployment |

### Frontend Architecture

The application follows a component-based architecture.

React components are used to organize the interface into reusable sections, while Three.js and React Three Fiber provide the 3D rendering environment.

Vite handles development and production builds.

---

## Project Architecture

The following is the documented JavaScript project structure.

```text
PradeepNath1-Portfolio/
│
├── public/
│   ├── favicon.svg
│   └── assets/
│
├── src/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Scene3D.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   │
│   ├── data.js
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
│
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
└── README.md
```

**Note:** This is the documented JavaScript structure. If your actual project uses TypeScript, use the actual `.tsx` and `.ts` filenames instead. The README structure should always match your repository.

### Main Directory Explanation

| Directory / File | Description |
|---|---|
| `public/` | Static assets and public resources |
| `public/favicon.svg` | Website favicon |
| `public/assets/` | Images and other static assets |
| `src/` | Main application source code |
| `src/components/` | Reusable React components |
| `src/data.js` | Portfolio content and personal information |
| `src/App.jsx` | Main application component |
| `src/main.jsx` | Application entry point |
| `src/styles.css` | Global styling |
| `index.html` | Main HTML document |
| `package.json` | Dependencies and npm scripts |
| `vite.config.js` | Vite configuration |
| `.gitignore` | Files excluded from Git |
| `README.md` | Project documentation |

---

## System Requirements

Before installing the project, make sure your development environment meets the following requirements.

| Requirement | Recommended Version |
|---|---|
| Operating System | Windows 10/11, Ubuntu Linux or macOS |
| Node.js | 20.19+ or 22.12+ |
| npm | Version included with Node.js |
| Git | Latest stable version |
| Code Editor | Visual Studio Code |
| Browser | Latest Chrome, Firefox or Edge |
| Internet | Required for initial dependency installation |

### Verify Installation

Open your terminal and execute:

```bash
node -v
npm -v
git --version
```

If the commands return version numbers, the required tools are available.

---

## Installation and Setup

Follow these steps to run the project on your local computer.

### Step 1: Clone the Repository

Open your terminal:

```bash
git clone https://github.com/PradeepNath1/PradeepNath1.git
```

Navigate into the project directory:

```bash
cd PradeepNath1
```

Replace the repository URL if your actual GitHub repository has a different name.

### Step 2: Open the Project in Visual Studio Code

```bash
code .
```

If the `code` command is unavailable, open Visual Studio Code and select:

**File → Open Folder → Select the project directory**

### Step 3: Install Dependencies

Run:

```bash
npm install
```

This installs the packages defined in `package.json`.

### Step 4: Start the Development Server

```bash
npm run dev
```

Vite will display a local development URL.

Normally:

```text
http://localhost:5173
```

Open this address in your browser to view the portfolio.

---

## Running the Project

### Development Mode

```bash
npm run dev
```

Use development mode while editing the website.

Changes to supported source files are automatically reflected in the browser.

### Production Build

```bash
npm run build
```

This creates an optimized production version of the application.

### Preview Production Build

```bash
npm run preview
```

This allows you to preview the generated production application locally.

### Build Output

The production files are generated inside:

```text
dist/
```

The `dist/` directory is the folder that should be deployed to a static hosting provider.

---

## Portfolio Customization

Before publishing, update the sample information and replace it with accurate personal details.

### 1. Update Personal Information

Open:

```text
src/data.js
```

Update the profile information, including:

- Full name.
- Professional headline.
- Biography.
- Email address.
- Location.
- GitHub profile.
- LinkedIn profile.
- Profile image.
- Professional interests.

### 2. Update Technical Skills

Add only technologies and skills that you can confidently demonstrate.

Organize skills into relevant categories, such as:

- Programming Languages.
- Frontend Development.
- Backend Development.
- Database Management.
- Software Development Tools.
- Graphic Design.
- Operating Systems.
- Other Technical Skills.

### 3. Add Projects

Each project should ideally include:

- Project title.
- Short description.
- Project objectives.
- Technologies used.
- GitHub repository.
- Live demonstration.
- Development status.

Use accurate project statuses:

| Status | Meaning |
|---|---|
| Completed | Project development is finished |
| In Development | Development is ongoing |
| Prototype | An initial working model |
| Research Phase | Project is being researched |

### 4. Add Your Profile Image

Place your profile image inside:

```text
public/profile.jpg
```

If your application uses an avatar property in `src/data.js`, update it to:

```javascript
avatar: "/profile.jpg"
```

Make sure the component actually reads this property.

### 5. Update Social Media Links

Replace sample URLs with your actual accounts.

Example:

```javascript
github: "https://github.com/PradeepNath1",
linkedin: "YOUR_LINKEDIN_PROFILE_URL",
email: "YOUR_EMAIL_ADDRESS"
```

These values are examples; adjust them to match your actual data structure.

### 6. Customize Colors and Layout

Open:

```text
src/styles.css
```

You can modify:

- Primary and secondary colors.
- Background colors.
- Typography.
- Section spacing.
- Navigation design.
- Button styles.
- Animation effects.
- Responsive breakpoints.
- 3D scene layout.

### Suggested Color Palette

| Element | Color |
|---|---|
| Primary Blue | `#2563EB` |
| Dark Blue | `#1E3A8A` |
| Light Blue | `#DBEAFE` |
| White | `#FFFFFF` |
| Silver | `#E5E7EB` |
| Dark Text | `#111827` |
| Secondary Text | `#64748B` |
| Background | `#F8FAFC` |

---

## 3D Environment and Interaction

The portfolio uses Three.js and React Three Fiber to provide three-dimensional visual elements.

### Technologies

- Three.js
- React Three Fiber
- Drei

### Interaction

Depending on the implementation, visitors can interact with the 3D scene through:

- Mouse movement.
- Mouse dragging.
- Interactive object rotation.
- Keyboard navigation.
- Responsive scene adjustments.

### Graphics Performance

The 3D experience should be tested on different devices and browsers.

For devices with limited graphics performance, consider reducing:

- Shadow quality.
- Geometry complexity.
- Particle count.
- Animation intensity.
- Rendering resolution.

---

## Git and GitHub Workflow

GitHub is used to maintain the source code, track changes, and manage the development history.

### Initial Repository Setup

If Git has not already been initialized:

```bash
git init
```

Add all project files:

```bash
git add .
```

Create the first commit:

```bash
git commit -m "Initial portfolio release"
```

Set the main branch:

```bash
git branch -M main
```

Connect the GitHub repository:

```bash
git remote add origin https://github.com/PradeepNath1/PradeepNath1.git
```

Push the project:

```bash
git push -u origin main
```

If your repository already has a remote named `origin`, do not add it again. Check it using:

```bash
git remote -v
```

### Updating the Repository

Whenever you make changes:

```bash
git status
git add .
git commit -m "Update portfolio"
git push origin main
```

### Creating a Development Branch

For a new feature:

```bash
git checkout -b feature/new-section
```

After completing the feature:

```bash
git add .
git commit -m "Add new portfolio section"
git push -u origin feature/new-section
```

You can then create a Pull Request on GitHub.

---

## Deployment with Vercel

The recommended hosting platform for this Vite-based portfolio is Vercel.

### Step 1: Prepare the Repository

Make sure the latest project files have been pushed to GitHub.

```bash
git add .
git commit -m "Prepare portfolio for deployment"
git push origin main
```

### Step 2: Open Vercel

Visit:

https://vercel.com

Sign in using your GitHub account.

### Step 3: Import the Project

1. Open the Vercel dashboard.
2. Select **Add New → Project**.
3. Find your GitHub repository.
4. Select **Import**.

### Step 4: Configure Project Settings

Use these settings:

| Setting | Configuration |
|---|---|
| Framework Preset | Vite |
| Root Directory | `./` |
| Install Command | `npm install` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

Vercel may automatically detect these settings.

### Step 5: Deploy

Click **Deploy**.

Vercel will install the dependencies, execute the production build, and publish the website if the build succeeds.

### Step 6: Verify Deployment

Open the generated Vercel URL and verify:

- Homepage loads correctly.
- Navigation works.
- 3D graphics render.
- Images load.
- Project links work.
- Contact links work.
- Mobile layout displays correctly.

### Automatic Deployment

After connecting GitHub to Vercel, pushing new commits to the configured production branch normally triggers a new deployment automatically.

---

## Custom Domain Configuration

My personal portfolio domain:

**https://pradeepnath.com.np**

The domain is registered through Mercantile Communications and can be connected to Vercel.

### Step 1: Add the Domain in Vercel

1. Open your Vercel project.
2. Navigate to **Settings**.
3. Select **Domains**.
4. Add:

```text
pradeepnath.com.np
```

5. Follow the DNS instructions shown by Vercel.

### Step 2: Configure DNS

Open the domain management panel provided by your domain registrar.

Add or update the DNS records according to the exact values Vercel displays.

Do not assume that generic DNS records are correct for every Vercel project.

### Step 3: Verify Domain

Return to Vercel and check the domain verification status.

If the DNS records are correct, Vercel will complete domain verification.

### Step 4: Enable HTTPS

Vercel provisions SSL/TLS certificates for successfully configured domains.

After the certificate is active, verify that the website opens using:

```text
https://pradeepnath.com.np
```

HTTPS encrypts the connection between visitors and the website.

---

## GitHub Pages Deployment

Vercel is the recommended deployment platform for this project. GitHub Pages is an alternative for static hosting.

For a repository named `PradeepNath1`, the Vite base path normally needs to be:

```javascript
base: "/PradeepNath1/"
```

This setting belongs inside the Vite configuration.

For a custom domain or a GitHub user-site repository, the base path is generally:

```javascript
base: "/"
```

Configure a GitHub Pages workflow to build the project and publish the generated `dist/` directory.

Refer to the official documentation:

- [Vite Deployment Guide](https://vite.dev/guide/static-deploy.html)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)

---

## Performance and Accessibility

The portfolio aims to provide a consistent experience across modern browsers and devices.

### Performance Considerations

- Use appropriately sized images.
- Avoid unnecessarily large assets.
- Optimize 3D geometry.
- Limit expensive animation effects.
- Use production builds for deployment.
- Test loading performance on mobile devices.

### Accessibility Considerations

- Provide meaningful image alternative text.
- Use clear navigation labels.
- Maintain readable text contrast.
- Support keyboard navigation where implemented.
- Respect reduced-motion preferences where implemented.
- Use semantic HTML elements.

---

## Troubleshooting

### Problem 1: Node.js or npm Not Found

Check installation:

```bash
node -v
npm -v
```

If either command is unavailable, install a compatible Node.js version and reopen your terminal.

### Problem 2: Dependencies Are Missing

Run:

```bash
npm install
```

### Problem 3: Development Server Does Not Start

Check whether the required port is already in use.

Try:

```bash
npm run dev -- --port 5174
```

### Problem 4: Production Build Fails

Run:

```bash
npm install
npm run build
```

Review the terminal output for missing dependencies, incorrect imports, or syntax errors.

### Problem 5: Images Are Not Displaying

Verify:

- The image exists.
- The filename matches the source reference.
- The file is in the correct directory.
- Public assets use the correct path.

For an image inside `public/`, use a path such as:

```text
/profile.jpg
```

### Problem 6: Vercel Deployment Fails

Verify the following:

- GitHub repository is connected.
- `package.json` exists in the configured root directory.
- Build command is correct.
- Output directory is `dist`.
- Dependencies install successfully.
- Local production build succeeds.

### Problem 7: Custom Domain Is Not Working

Check:

- DNS records match Vercel's instructions.
- No conflicting DNS records exist.
- Domain verification is complete.
- SSL certificate provisioning has completed.

DNS changes may take time to propagate.

---

## Future Development

The portfolio is intended to evolve as my technical experience and professional work grow.

Potential future improvements include:

- [ ] Advanced interactive 3D environment.
- [ ] Detailed 3D computer-engineering workspace.
- [ ] More interactive project demonstrations.
- [ ] Dedicated project detail pages.
- [ ] Technical blog and articles.
- [ ] Downloadable professional CV.
- [ ] Backend-powered contact form.
- [ ] Dark and light theme switching.
- [ ] Advanced search-engine optimization.
- [ ] Website analytics.
- [ ] Performance optimization for mobile devices.
- [ ] English and Nepali language support.
- [ ] More interactive animations and transitions.

---

## Contact

For professional inquiries, technical discussions, collaborations, and project opportunities, you can connect through the following platforms.

| Platform | Link |
|---|---|
| Portfolio | [pradeepnath.com.np](https://pradeepnath.com.np) |
| GitHub | [PradeepNath1](https://github.com/PradeepNath1) |
| LinkedIn |[ Pradeep Nath ](https://www.linkedin.com/in/pradeep-nath-437375316/)|
| Email | Pradeepnathofficial@gmail.com |

---

## License

This repository is maintained as a personal portfolio project.

Unless a separate license is included in the repository, no permission is granted to redistribute, modify, or commercially reuse the project's original branding, personal content, or assets.

Third-party libraries and dependencies remain subject to their respective licenses.

---

## Acknowledgements

This project uses open-source technologies and tools, including:

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [Three.js](https://threejs.org/)
- [React Three Fiber](https://r3f.docs.pmnd.rs/)
- [Drei](https://drei.docs.pmnd.rs/)
- [Framer Motion](https://motion.dev/)
- [Lucide](https://lucide.dev/)
- [GitHub](https://github.com/)
- [Vercel](https://vercel.com/)

---

<div align="center">

# Pradeep Nath

**Computer Engineer | Full-Stack Developer | Graphic Designer**

*Building Technology. Designing Experiences. Creating Impact.*

[Portfolio](https://pradeepnath.com.np) · [GitHub](https://github.com/PradeepNath1)

**© 2026 Pradeep Nath. All Rights Reserved.**

</div>
