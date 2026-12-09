# loftwire.dev

The Loftwire website: static HTML, served by Vercel from this repo (DNS at Cloudflare). Pushing to `main` deploys; `main` is protected, so changes go through a pull request (the owner can merge their own).

- `index.html`: home · `docs.html`: connect a coding agent (MCP) · `pricing.html` · `about.html` · `contact.html`
- `vercel.json`: clean URLs and redirects (`/agents` → `/docs`, `/signup` → `/contact` for now, `/login` → the client portal sign-in)
- `images/`: archival photos (credits are on the pages) · site icons at the root
- `options/b`, `options/c`: unlisted design drafts (noindex)

House rules for anyone, or any agent, editing this repo: see `CLAUDE.md`.
