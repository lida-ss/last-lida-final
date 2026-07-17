# My Portfolio (React + React Router)

A personal portfolio website built with **React** and **React Router**, based on the
iPortfolio Bootstrap template. Includes 4 pages: **Home, About, Resume, Contact**.

## How to open / run this project

1. Install [Node.js](https://nodejs.org/) (v18 or newer) if you don't have it.
2. Unzip this folder, then open a terminal inside it.
3. Install dependencies:
   ```
   npm install
   ```
4. Start the local dev server:
   ```
   npm run dev
   ```
5. Open the link shown in the terminal (usually http://localhost:5173) in your browser.

To build a production version (a static `dist/` folder you could deploy anywhere):
```
npm run build
npm run preview   # to preview the production build locally
```

## Where to edit your info

Everything personal (your name, bio, skills, education, work/projects, contact info)
lives in **one file**: `src/data/profile.js`. Edit that file and the whole site updates —
you don't need to touch the page components unless you want to change layout.

Your profile photo is at `public/assets/img/my-profile-img.jpg` — replace it with your
own photo (keep the same filename, or update the path in `src/components/Header.jsx`
and `src/pages/About.jsx`).

## Project structure

```
src/
  data/profile.js       <- edit YOUR info here
  components/
    Header.jsx           <- sidebar nav (uses React Router NavLink)
    Footer.jsx
    Layout.jsx            <- wraps every page (header/footer + scroll-to-top)
  pages/
    Home.jsx
    About.jsx
    Resume.jsx
    Contact.jsx
  App.jsx                 <- React Router routes are defined here
  main.jsx                <- app entry point
public/assets/            <- template CSS/images/icons (Bootstrap, icons, fonts)
```

## Notes for the exam write-up

- **React Project**: created with Vite (`npm create vite`).
- **React Router**: `react-router-dom` is used in `App.jsx` to set up routes for
  `/`, `/about`, `/resume`, `/contact`, all sharing a common `Layout` (header + footer).
- The contact form is front-end only (it just shows a confirmation message) — to
  actually send emails you'd need to connect it to a service like Formspree, EmailJS,
  or your own backend API.
- If your team has 2–3 members, a natural way to split the work is one page each
  (e.g. one person on Home + Header/Footer, one on About + Resume, one on Contact),
  since each page is its own file.
