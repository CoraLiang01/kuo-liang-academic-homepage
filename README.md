# Kuo Liang — Academic Homepage

A static, data-driven academic homepage built with Astro, TypeScript, and CSS. It presents Kuo Liang's profile, research interests, manuscripts, working papers, education, and CV availability.

## Structure

- `src/data/profile.json` — biography, interests, and optional links
- `src/data/publications.json` — publication records and links
- `src/data/education.json` — education
- `src/components/` — publication rendering
- `src/layouts/` and `src/pages/` — page structure
- `src/styles/` — responsive styling
- `public/images/` and `public/files/` — future photo and CV

## Local development

Requires Node.js 20 or newer. Run `npm install`, then `npm run dev`. Run `npm run build` for a type check and production build. Preview with `npm run preview`.

## Update content

Edit `src/data/profile.json` to change the biography, interests, or personal links. Optional fields are `email`, `googleScholar`, `github`, `linkedin`, `photo`, and `cv`; add only verified links. Edit `src/data/education.json` for education.

To add a paper, add an object to `src/data/publications.json` with `title`, `status`, `links`, `featured`, and `group` (`review` or `working`). Optional fields include `authors`, `venue`, `year`, and `abstract`. Change `status` in that same file when a manuscript changes stage. Each link needs a `type` (`SSRN`, `PDF`, `Code`, or `Project`) and a real `url`. The page updates automatically on rebuild.

The current `public/images/profile.jpg` is a neutral illustrated placeholder. Replace that file with a real photograph of the same name to update the portrait; no page code change is needed. Alternatively, set the optional `photo` field in `src/data/profile.json` to another image path. Add a real CV at `public/files/cv.pdf`, then set `"cv": "/files/cv.pdf"` in `src/data/profile.json`. Until then the site displays “CV forthcoming.”

## Deploy to Vercel

Import the GitHub repository into Vercel with the Astro preset. Use `npm install`, `npm run build`, and `dist` for install, build, and output settings. The stable Vercel domain is configured as `site` in `astro.config.mjs` for the sitemap and canonical URL. For a custom domain, change that value to the final `https://` origin and redeploy. Future pushes to the connected branch publish updates.

## Custom domain

Add the domain in Vercel Project Settings → Domains. Use the DNS records shown for that project in your registrar; do not assume fixed values. Wait for DNS verification and SSL issuance, select the primary domain, and verify HTTPS and the redirect for `www`.
