# TechBuddy Labs — React landing page

Independent web development assessment concept, not an official company site.

## Local development
Install Node.js, then run `npm ci` and `npm run dev`. Open http://127.0.0.1:8080.
Run `npm run build` for a production build, then open `dist/index.html` directly.

## Structure
- App.jsx: React function components for navigation, hero, services, process, contact and footer.
- index.html, styles.css, mark.svg: source shell, responsive styles and logo.
- build.mjs: esbuild configuration and static asset copying.
- package.json and package-lock.json: dependency versions.
- dist/: generated production files, excluded from source control.
- .github/workflows/pages.yml: CI builds and deploys dist/ to GitHub Pages.

## Features
Responsive navigation, persistent light/dark mode, keyboard access and reduced-motion support.
Service links preselect the contact form. The form validates, saves synthetic test data in browser session storage, generates a downloadable receipt and can clear the inquiry. It does not send email or contact the actual company.

## Hosting
GitHub Pages is set to GitHub Actions; the workflow installs locked dependencies, runs the build and publishes the dist artifact.
