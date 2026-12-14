# PradeepNath1 | 3D Interactive Portfolio

\<p align="center">
&#x20; \<img src="public/favicon.svg" alt="PradeepNath1 Logo" width="100" />
\</p>

\<h3 align="center">
&#x20; Computer Engineer | Full-Stack Developer | Graphic Designer
\</h3>

\<p align="center">
&#x20; A modern, interactive, and responsive 3D personal portfolio showcasing my technical skills, creative work, projects, research, and professional journey.
\</p>

\<p align="center">
&#x20; \<a href="[https://pradeepnath.com.np](https://pradeepnath.com.np)">\<strong>Visit Portfolio\</strong>\</a>
&#x20; ·
&#x20; \<a href="[https://github.com/PradeepNath1](https://github.com/PradeepNath1)">\<strong>GitHub Profile\</strong>\</a>
\</p>

---

## About the Project

**PradeepNath1 Portfolio** is a personal portfolio website designed to present my identity as a computer engineering student and technology enthusiast.

The website combines modern web technologies, interactive 3D graphics, smooth animations, and a clean user interface to create an engaging digital experience.

The visual direction follows a **professional + futuristic hybrid design**, featuring a white, silver, and blue color palette with interactive 3D elements.

The portfolio is designed to be responsive, accessible, and optimized for deployment on modern hosting platforms.

## Live Website

🌐 **Portfolio:** [https://pradeepnath.com.np](https://pradeepnath.com.np)

💻 **GitHub:** [https://github.com/PradeepNath1](https://github.com/PradeepNath1)

> Replace the links above if your actual GitHub username or deployed website URL differs.

## Key Features

- **Interactive 3D Environment:** Three-dimensional visual elements powered by Three.js and React Three Fiber.
- **Modern UI/UX:** Clean white, silver, and blue visual identity.
- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.
- **Smooth Animations:** Motion effects and transitions using Framer Motion.
- **Interactive Navigation:** Easy navigation between portfolio sections.
- **Mouse Interaction:** Interactive 3D objects with mouse-based controls.
- **Keyboard Controls:** Keyboard navigation support.
- **About Me:** Personal introduction, background, and professional interests.
- **Technical Skills:** Presentation of programming languages, tools, and technologies.
- **Projects Showcase:** Dedicated section for software development and engineering projects.
- **Experience:** Academic, technical, and organizational experience.
- **Research:** Research interests and academic contributions.
- **Achievements:** Recognition, certificates, and professional accomplishments.
- **Contact Section:** Easy access to contact information.
- **SEO Foundation:** Structured page metadata and search-engine-friendly content.
- **Performance Conscious:** Optimized frontend architecture and responsive visual effects.

## Technology Stack

| Technology              | Purpose                               |
| ----------------------- | ------------------------------------- |
| React                   | Component-based user interface        |
| Vite                    | Frontend development and build tool   |
| JavaScript / TypeScript | Application logic                     |
| Three.js                | 3D graphics rendering                 |
| React Three Fiber       | React integration for Three.js        |
| Drei                    | Reusable 3D helpers                   |
| Framer Motion           | Animations and transitions            |
| Lucide React            | Modern icon library                   |
| CSS3                    | Styling and responsive layouts        |
| Git & GitHub            | Version control and source management |
| Vercel                  | Hosting and deployment                |

## Project Architecture

The project follows a component-based structure to keep the code organized, maintainable, and scalable.

```text
PradeepNath1-Portfolio/
│
├── public/
│   ├── favicon.svg
│   └── assets/
│
├── src/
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

> The structure above describes the intended project organization. Keep it synchronized with the actual files in your repository.

## Getting Started

Follow these instructions to download, configure, and run the project locally.

### 1. Prerequisites

Install the following software:

- Node.js 20.19+ or 22.12+
- npm
- Git
- Visual Studio Code (recommended)

Check your installed versions:

```bash
node -v
npm -v
git --version
```

### 2. Clone the Repository

```bash
git clone https://github.com/PradeepNath1/PradeepNath1.git
```

Navigate to the project directory:

```bash
cd PradeepNath1
```

> Update the clone URL if your repository has a different name.

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

Open the local development URL:

```text
http://localhost:5173
```

Vite will automatically reload the application when you make changes to the source files.

## Production Build

To generate an optimized production version:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

The generated production files will be available in:

```text
dist/
```

## Personalization Guide

Before publishing, replace all sample information with accurate personal information.

### 1. Update Personal Information

Edit:

```text
src/data.js
```

Update the following information:

- Full name
- Professional headline
- Email address
- Location
- GitHub profile
- LinkedIn profile
- Professional biography
- Education
- Skills
- Experience
- Projects
- Research
- Achievements

### 2. Update Projects

Add your real projects with:

- Project title
- Description
- Technologies used
- GitHub repository URL
- Live demonstration URL
- Project completion status

Use accurate project statuses such as:

- Completed
- In Development
- Prototype
- Research Phase

### 3. Add Profile Image

Place your portrait inside:

```text
public/profile.jpg
```

Update the avatar path in the profile data:

```javascript
avatar: "/profile.jpg"
```

### 4. Update Social Links

Replace sample social links with your actual profiles.

```javascript
github: "https://github.com/PradeepNath1",
linkedin: "YOUR_LINKEDIN_PROFILE_URL",
email: "YOUR_EMAIL_ADDRESS"
```

### 5. Customize the Design

Modify:

```text
src/styles.css
```

You can customize:

- Color palette
- Typography
- Background effects
- 3D visual appearance
- Animation speed
- Responsive breakpoints
- Section spacing
- Navigation appearance

## Keyboard Controls

The portfolio supports keyboard interaction alongside mouse controls.

| Key                | Action                                             |
| ------------------ | -------------------------------------------------- |
| `Alt + Arrow Down` | Navigate to the next section                       |
| `Esc`              | Close an open menu or interaction, where supported |
| Mouse Drag         | Rotate the interactive 3D object                   |

Actual controls depend on the components enabled in the current version.

## Deployment Guide

### Option 1: Deploy Using Vercel (Recommended)

Vercel provides a straightforward deployment workflow for Vite applications.

**Step 1: Push the project to GitHub**

```bash
git add .
git commit -m "Initial portfolio release"
git push origin main
```

**Step 2: Open Vercel**

Visit:

[https://vercel.com](https://vercel.com)

Sign in using your GitHub account.

**Step 3: Import Repository**

1. Select **Add New Project**.
2. Choose your GitHub repository.
3. Import the portfolio project.

**Step 4: Configure Build Settings**

| Setting          | Value           |
| ---------------- | --------------- |
| Framework Preset | Vite            |
| Build Command    | `npm run build` |
| Output Directory | `dist`          |
| Install Command  | `npm install`   |

**Step 5: Deploy**

Click **Deploy** and wait for the production build to complete.

Vercel will provide a deployment URL.

### Option 2: Connect a Custom Domain

My custom domain:

[**https://pradeepnath.com.np**](https://pradeepnath.com.np)

To connect it:

1. Open your Vercel project dashboard.
2. Navigate to **Settings → Domains**.
3. Add `pradeepnath.com.np`.
4. Add the DNS records shown by Vercel to your domain provider's DNS management panel.
5. Verify the domain in Vercel.
6. Wait for DNS propagation and SSL certificate provisioning.

**Important:** Use the exact DNS records displayed in your Vercel dashboard. Do not copy generic DNS values from another project.

Once verification is complete, Vercel can serve your portfolio over HTTPS.

## GitHub Workflow

Recommended workflow for maintaining the portfolio:

```bash
# Check current changes
git status

# Stage changes
git add .

# Commit changes
git commit -m "Update portfolio"

# Push changes to GitHub
git push origin main
```

For larger updates, create a separate branch:

```bash
git checkout -b feature/new-section
```

After completing the changes:

```bash
git add .
git commit -m "Add new portfolio section"
git push -u origin feature/new-section
```

Open a Pull Request on GitHub to merge the changes into `main`.

## Performance and Accessibility

The project aims to provide:

- Responsive layouts across screen sizes.
- Accessible navigation and interactive controls.
- Reduced-motion support where implemented.
- Efficient component organization.
- Optimized production builds.
- Clear content hierarchy.
- A graceful experience on devices with limited graphics performance.

## Future Improvements

Planned enhancements may include:

- [ ] Advanced interactive 3D environment.
- [ ] More detailed 3D computer-engineering workspace.
- [ ] Interactive project demonstrations.
- [ ] Dedicated project detail pages.
- [ ] Blog and technical writing section.
- [ ] Downloadable professional CV.
- [ ] Backend-powered contact form.
- [ ] Dark and light theme switching.
- [ ] Advanced SEO and analytics.
- [ ] Performance improvements for mobile devices.
- [ ] Multilingual support (English and Nepali).

## Contact

For professional inquiries, collaboration, technical discussions, and project opportunities:

| Platform  | Link                                                               |
| --------- | ------------------------------------------------------------------ |
| Portfolio | [https://pradeepnath.com.np](https://pradeepnath.com.np)           |
| GitHub    | [https://github.com/PradeepNath1](https://github.com/PradeepNath1) |
| LinkedIn  | Add your LinkedIn URL                                              |
| Email     | Add your professional email                                        |

## License

This project is maintained as a personal portfolio.

You may use the repository as a reference for learning and inspiration. Before reusing its source code, graphics, branding, or other assets, check their respective licenses and obtain permission where required.

---

\<p align="center">   \<strong>Pradeep Nath\</strong>   \<br />   Computer Engineer | Full-Stack Developer | Graphic Designer   \<br />\<br />   \<em>Building technology. Designing experiences. Creating impact.\</em>   \<br />\<br />   © 2026 Pradeep Nath. All rights reserved. \</p>
