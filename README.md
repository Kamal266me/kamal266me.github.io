# nia1003.github.io

Personal site of Liang-Chieh (Nia) Lee: projects, publications and experience.
Live at **https://nia1003.github.io**

## Structure

| Path | What |
|---|---|
| `lib/content.ts` | All site content: profile, projects, publications, experience, awards |
| `app/page.tsx` | Home page |
| `app/projects/[slug]/page.tsx` | One page per project (problem, architecture diagram, results) |
| `components/Mermaid.tsx` | Renders architecture diagrams in the browser |
| `public/cards/` | Project cover images (shared with the GitHub profile) |

To edit the site, change `lib/content.ts` and push to `main`; GitHub Actions builds a static export and deploys it to Pages.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

Built with Next.js (static export) and Mermaid.
