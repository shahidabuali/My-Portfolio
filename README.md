# Shahida Bu Ali — Portfolio

A personal portfolio site for a front-end and full-stack developer: selected work, experience, skills, services, and a contact form that actually delivers messages.

**Live:** [shahidas-portfolio.vercel.app](https://shahidas-portfolio.vercel.app/)

## What's in this repo

- `portfolio.html` — the main single-page site (projects, experience, skills, process, services, about, contact)
- `admin.html` — private messages dashboard (kept out of search engines via `vercel.json`)
- `privacy.html`, `terms.html` — legal pages
- `api/contact.js` — serverless function: stores messages in Supabase and emails them via Resend, with a honeypot spam trap
- `images/`, `favicon.*`, `apple-touch-icon.png` — site assets
- `Shahida-Bu-Ali-CV.pdf` — downloadable CV
- `site-audit.py` — local SEO / accessibility audit helper
- `vercel.json` — rewrites, redirects, cache rules, and security headers

## Built with

HTML · CSS · JavaScript · Vercel Serverless Functions · Supabase · Resend

## Run locally

```bash
python -m http.server 8000
# open http://localhost:8000/portfolio.html
```

To test the contact form locally, use `vercel dev` so `/api/contact` is available.

<details>
<summary>Contact form setup</summary>

Set these as Vercel environment variables (or in `.env.local` for `vercel dev`):

- `RESEND_API_KEY` — API key from Resend
- `NOTIFY_EMAIL` — address that receives new messages
- `FROM_EMAIL` — optional sender address (defaults to Resend's test sender)

The form validates name, email, and message, silently drops bot submissions via a hidden `website` field, saves to the Supabase `messages` table, and sends an email notification.

</details>

<details>
<summary>SEO & deployment notes</summary>

`vercel.json` maps `/` to `portfolio.html`, redirects `/portfolio.html` to `/`, sets cache headers for fonts and images, blocks indexing of `admin.html`, and adds `X-Content-Type-Options: nosniff` plus a strict referrer policy. Run `python site-audit.py <site-folder>` for a quick local check before deploying.

</details>

## About

Built by **Shahida Bu Ali** — open to remote roles and freelance projects.

[Live site](https://shahidas-portfolio.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/shahidabuali/) · [GitHub](https://github.com/shahidabuali) · Email: shahidabuali123@gmail.com
