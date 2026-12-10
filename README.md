# loftwire.dev

The Loftwire website: static HTML, served by Vercel from this repo (DNS at Cloudflare). Pushing to `main` deploys; `main` is protected, so changes go through a pull request (the owner can merge their own).

- `index.html`: home · `agents.html`: for coding agents (setup is in the portal) · `pricing.html` · `about.html` · `contact.html`
- `vercel.json`: clean URLs and redirects (`/docs` → `/agents`, `/signup` → the app's sign-up page, `/login` → the client portal sign-in)
- `images/`: archival photos (credits are on the pages) · site icons at the root

House rules for anyone, or any agent, editing this repo: see `CLAUDE.md`.
