# Saroj Acharya — Cinematic Creator Portfolio

A premium, dark cinematic portfolio site built for brand collaborations,
vehicle reviews, and digital marketing partnerships. Built with React,
Tailwind CSS, and Framer Motion.

## Run it locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

Outputs a static site to `dist/`. Preview it with:

```bash
npm run preview
```

## Deploy

The `dist/` folder is fully static — deploy it to:

- **Vercel**: `npx vercel --prod`, or connect the GitHub repo at vercel.com
- **Netlify**: drag the `dist/` folder into the Netlify dashboard
- **GitHub Pages**: push `dist/` contents to a `gh-pages` branch

## Where to edit things

All real content lives in one file:

```
src/data/content.js
```

Edit that file to:
- Update name, titles, tagline, email, or social links (`PROFILE`)
- Add/remove featured video projects (`PROJECTS`) — just swap the YouTube video ID
- Edit areas of expertise (`EXPERTISE`)
- Update "Why Brands Work With Me" points (`WHY_BRANDS`)
- Replace testimonials with real client feedback (`TESTIMONIALS`)

## Replacing the profile photo

Swap `src/assets/saroj-profile.jpg` with a new image (same filename), or
update the import path in `src/components/Hero.jsx`. For best performance,
compress photos before adding them (JPEG, under ~150KB for a hero image).

## Featured video projects

Each project card uses the YouTube video ID to pull a real thumbnail
(`https://img.youtube.com/vi/<id>/maxresdefault.jpg`, with a fallback to
`hqdefault.jpg` if no HD thumbnail exists) and opens an embedded YouTube
player in a modal when clicked — no separate hosting needed.

## Contact form

Opens the visitor's email client via `mailto:` (no backend required). To
wire it to a real backend or service like Formspree or Resend, edit
`handleSubmit` in `src/components/Contact.jsx`.

## SEO

Meta tags, Open Graph data, and JSON-LD structured data are in `index.html`.
Update `og:url` and `canonical` once the site has a real domain.

## Tech stack

- React 19 + Vite
- Tailwind CSS 3
- Framer Motion (scroll reveals, cycling titles, modal transitions)
- lucide-react (icons)
