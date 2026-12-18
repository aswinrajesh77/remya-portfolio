# REMYA R – Portfolio (React + Vite)

## Run locally
1. Extract `REMya-R-Portfolio.zip`, then open the `REMya-Portfolio` folder in VS Code (File > Open Folder).
2. In the VS Code terminal run:
```
npm install
npm run dev
```
Open the address shown (usually http://localhost:5173).

## Edit content (everything is in `src/data/portfolioData.js`)
- **Photos:** replace files in `public/images/` (keep the names `remya-hero.jpg`, `remya-hero-640.jpg`, `remya-about*.jpg`, `remya-contact*.jpg`, or change the names in the `images` block). Untouched originals are in `public/images/originals/`.
- **Instagram Reels:** edit the `reels` list (paste each full reel URL). A reel loads when a visitor presses play; "Watch on Instagram" always works as a fallback.
- **Social links:** `instagram`, `linkedin`, `youtube` (leave `youtube` empty to keep it hidden).
- **Contact info:** `email`, `whatsappDisplay`, `whatsappLink` (format `https://wa.me/91XXXXXXXXXX`).
- **Optional sections:** add items to `projects` / `testimonials` and set `show.previousWork` / `show.testimonials` to `true`.

## Build
```
npm run build
npm run preview
```
Output goes to `dist/`.

## Deploy
**Vercel:** push the folder to GitHub, import it at vercel.com/new, framework "Vite", build `npm run build`, output `dist`.
**Netlify:** push to GitHub, "Add new site > Import", build command `npm run build`, publish directory `dist`. (Or drag the `dist` folder onto app.netlify.com/drop.)
