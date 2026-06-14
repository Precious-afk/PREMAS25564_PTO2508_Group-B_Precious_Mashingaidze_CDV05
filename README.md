# Developer Portfolio — Precious Mashingaidze

My personal portfolio website, built while studying software development at CodeSpace in Cape Town. It showcases my projects, skills and contact details, and is built with plain HTML, CSS and vanilla JavaScript — no frameworks and no build step.

## How to view the site locally

The site is not deployed live yet. To view it on your own machine:

### Option 1 — open the file directly (easiest)

1. Download or clone this folder.
2. Double-click `index.html`, or right-click it → Open With → your browser.

### Option 2 — run a local web server

From inside the project folder, run one of the following, then open the address it prints:

```bash
# Python 3 (pre-installed on macOS and most Linux systems)
python3 -m http.server 8000
# then visit http://localhost:8000

# or, if you have Node.js installed
npx serve .
```

### Option 3 — VS Code Live Server

If you use VS Code, install the "Live Server" extension, then right-click `index.html` and choose **Open with Live Server**. The page will reload automatically whenever you save a change.

## Project structure

```text
portfolio/
├── index.html           # page content and markup
├── styles.css           # all styling and design tokens
├── script.js            # scroll reveal + photo flip-card behaviour
├── images/
│   ├── profile.jpg      # profile photo (hero)
│   └── caricature.svg   # cartoon caricature shown when the photo is flipped
└── README.md            # this file
```

## Features

- **Design & UX** — floating pill navigation with a gradient "Visit GitHub" button, a two-column hero with a circular profile photo, a git-log inspired project timeline, visible keyboard focus styles, and `prefers-reduced-motion` support.
- **Fun touches** — hover over the profile photo and it flips to a hand-drawn SVG caricature (tap on mobile, Enter/Space on keyboard); project cards lift and tilt on hover, screenshots zoom subtly, and tech tags light up.
- **Responsive** — the hero stacks to a single column on phones (photo first), fluid headings with `clamp()`, an auto-fit skills grid, and a tidied nav below 560 px.
- **Project showcase** — three projects from my CodeSpace DJS series, each with a description, technology tags, a repository link and a screenshot:
  - [DJS01 — Podcast App (vanilla JavaScript)](https://github.com/Precious-afk/PREMAS25564_PTO2508_Group-B_Precious-Mashingaidze_DJS01)
  - [DJS02 — Podcast Preview Web Component](https://github.com/Precious-afk/PREMAS25564_PTO2508_Group-B_Precious-Mashingaidze_DJS02)
  - [DJS03 — React Podcast Landing Page](https://github.com/Precious-afk/PREMAS25564_PTO2508_Group-B_Precious-Mashingaidze_DJS03)
- **SEO basics** — description, keywords and author meta tags, Open Graph and Twitter card tags, a canonical URL, semantic HTML5 landmarks, and descriptive section URLs (`#about`, `#projects`, `#skills`, `#contact`).
- **Progressive enhancement** — the scroll-reveal effect is the only JavaScript; the page works fully with JavaScript disabled.

## Customising

- **Colours and fonts** live at the top of `styles.css` in the `:root` design-token block — change those values to re-theme the whole site.
- **Content** lives in `index.html`; each section is marked with an HTML comment.
- **Screenshots** are inline SVG mock-ups inside each project card. To use real screenshots instead, replace each `<div class="shot">…</div>` block with `<div class="shot"><img src="images/your-screenshot.png" alt="Describe the screenshot" /></div>` and add the image files to an `images/` folder.

## Deploying

Any static host works: GitHub Pages, Netlify, Vercel or Cloudflare Pages. For GitHub Pages, push this folder to a repository and enable Pages on the main branch — `index.html` is picked up automatically. Once live, update the canonical and Open Graph URLs in the `<head>` of `index.html` to your real address.
