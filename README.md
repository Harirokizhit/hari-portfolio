# Haribabu S — Portfolio

A responsive, single-page developer portfolio built with HTML5, CSS3, Bootstrap 5 and vanilla JavaScript. Content is based on the supplied resume.

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a browser, or run a local static server:
   - Python: `python -m http.server 8000`
   - Then visit `http://localhost:8000`.
3. Internet is required for Bootstrap, Bootstrap Icons and Google Fonts CDNs.

## Personalization still needed
- **Profile photo:** no profile photo was included with the resume upload. Add your chosen photo as `images/profile.jpg`, then replace the initials avatar in `index.html` with an image element. Use `alt="Portrait of Haribabu S"` and `loading="eager"`.
- **LinkedIn:** the resume lists LinkedIn but does not include its URL. Add the exact profile URL when available.
- **GitHub / live demos:** no repository or demo URLs were supplied, so links have not been invented.
- **Certifications / achievements:** these were not listed in the supplied resume, so separate sections were omitted.
- **Contact form:** uses a `mailto:` handoff. For server-side submission, connect a backend or trusted form service and add spam protection.

## Resume
`assets/resume.pdf` is the supplied resume for the Download Resume button.

## Notes
The page uses semantic sections, responsive layout, keyboard-accessible native controls, reduced-motion support, lazy-by-default browser rendering for below-the-fold content, and a lightweight IntersectionObserver reveal effect. A Lighthouse score of 90+ cannot be guaranteed without testing the final deployment, hosting, network conditions and external assets. For best performance, self-host optimized fonts/icons and run Lighthouse after deployment.
