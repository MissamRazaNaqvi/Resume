# Missam Naqvi — Developer Portfolio

Personal portfolio website for **Missam Naqvi**, Software Developer based in Ahmedabad, Gujarat, India.

## Stack

- React 19 + Vite (JavaScript)
- Tailwind CSS v4
- Framer Motion
- Lucide React
- Self-hosted `@fontsource` typography (`Inter`, `Manrope`, `JetBrains Mono`)

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customization

All profile details, experience entries, skills, projects, and contact settings live in `src/data/portfolio.js`:

- **Employment / Project Dates**: Update `period` on each entry in `experience`.
- **LinkedIn & GitHub URLs**: Update `personal.social.linkedin` and `personal.social.github`.
- **Profile Image**: Drop your photo at `src/assets/profile.jpg` (or `.png` / `.webp`) for automatic detection, or place it in `public/` and set `personal.profileImage` (e.g. `'/missam.jpg'`).
- **Resume PDF**: Configured to `/Missam_Naqvi_Resume.pdf` (served from `public/Missam_Naqvi_Resume.pdf`). Set `personal.resumePdfUrl` to `null` if you prefer the print-to-PDF preview modal.
- **Contact Form Backend**: Set `personal.contactFormEndpoint` (e.g. a Formspree endpoint) to submit over HTTPS POST; while `null`, the form validates inputs and opens a `mailto:` draft in the user's email client.
