# virus-pk.github.io

Portfolio of Tauqeer Ahmad, technical product and project manager. Live at **https://virus-pk.github.io/**.

A single static page built with [Astro](https://astro.build) and [Tailwind CSS 4](https://tailwindcss.com), deployed to GitHub Pages. It has an editorial layout (Geist and Instrument Serif type, indigo accent) with light and dark themes.

## Development

Requires Node 22.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # serve the built site
```

## Where things live

| What | File |
| --- | --- |
| All copy: profile, experience, case studies, side projects, metrics, services, skills | `src/data/portfolio.ts` |
| Page layout, sections, nav, theme toggle and contact | `src/pages/index.astro` |
| Project card (cover drawn in CSS from each project's `hue` and `mock` fields when there is no screenshot) | `src/components/ProjectCard.astro` |
| Theme colours and global styles | `src/styles/global.css` |
| Avatar, LinkedIn QR, Open Graph image, favicon | `public/` |
| Project screenshots | `public/projects/` |

Sections on the page: hero, metrics, Work (case studies and side projects), Experience, About (services and skills) and Contact.

### Common edits

- **Change text or add a project:** edit `src/data/portfolio.ts`. Case studies go in `caseStudies`, other projects in `sideProjects`. A screenshot is optional: put it in `public/projects/` and set `image`.
- **Add a CV download:** put the PDF in `public/` and set `profile.cv` to its path. The CV button stays hidden while `cv` is empty.
- **Change colours:** edit the theme variables in `src/styles/global.css`.

## Deployment

Every push to `master` is built and deployed by `.github/workflows/deploy.yml`. In **Settings → Pages**, the source must be **GitHub Actions**.

## License

[MIT](LICENSE)
