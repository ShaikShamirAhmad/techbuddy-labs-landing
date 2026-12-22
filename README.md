# TechBuddy Labs — landing page concept

A responsive website concept for the TechBuddy Labs practical assessment. This is an independent demo, not an official company site.

## Run locally
Open index.html directly or serve the project folder with a static web server (for example, `python -m http.server 8000`). No dependencies, build step, API key or package installation is required.

## Architecture
- Semantic HTML5 for hero, services, process and contact section.
- CSS custom properties, Grid/Flexbox, responsive breakpoints and reduced-motion support.
- Vanilla JavaScript for mobile navigation, system-aware persistent theme selection, service preselection and validated contact form.
- Original vector logo and illustrative product interface; no external fonts or stock imagery.

## Contact form
The static GitHub Pages review version uses a functioning form with validation, a confirmation reference, a downloadable test receipt, and a clear button; the most recent record is kept in session storage only. It **does not send email or collect live contacts**. Only enter synthetic test information.
For a live-demo server submission, the form is prepared for Netlify Forms (enable form detection on a Netlify deploy, then redeploy). On a Netlify subdomain the JavaScript sends URL-encoded POST data to the site, reports the HTTP result, and retains the test receipt. Ensure the form appears in the dashboard and verify submissions before claiming that server delivery works. No real company recipient is configured.

## Review checklist
- Mobile width: menu opens/closes and no horizontal scrolling.
- Desktop width: hero, services and contact all align.
- Theme: both color modes; preference survives a reload.
- Contact: blank fields and invalid email fail validation; service links preselect; valid fictional data produces a receipt and clear works.
