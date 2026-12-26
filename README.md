# UPES ACM-W

Meet the people behind the [UPES ACM-W Student Chapter](https://acm-w-website.netlify.app/), explore its initiatives and browse photographs from chapter events.

![UPES ACM-W home page with the chapter navigation and a star-filled background](docs/screenshots/home.png)

## Explore the chapter

1. Start on **Home** for the chapter introduction, initiatives and achievements.
2. Open **About** to read about the chapter’s mission and the story of Lady Ada Lovelace.
3. Visit **Team** to meet the members, then open **Gallery** to browse event photos.
4. Use **Contact** to find ways to reach the chapter.

## How the site works

React Router connects the five pages in `src/App.jsx`. The site uses GSAP and Framer Motion for animation, with images and team portraits in `src/assets/`. Edit the source in `src/`. Vite writes the production files to `dist/`.

The contact form uses EmailJS. To connect your own form, copy `.env.example` to `.env.local` and supply your EmailJS service ID, template ID, public key and target address. Restart Vite after changing these values.

## Run locally

Use Node.js 22.18 or newer and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173) or the URL printed by Vite.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check the source with ESLint |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Serve the latest production build locally |
