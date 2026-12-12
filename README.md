# Muhammad Ahmed Saleem — Portfolio

Personal portfolio of a BS Cyber Security student at Air University, Islamabad.
Dark, cinematic black-and-white design built with plain HTML, CSS and JavaScript — no frameworks, no build step.

## Sections
- **Hero** — animated pencil-sketch portrait with WebGL smoke background
- **Introduction** and **Beyond the code**
- **Projects** — Digital Inheritance Vault, Ghost Key (3D carousel)
- **Skills** — rotating 3D ring
- **About & capabilities** — bio, numbers, workflow, location, currently, interests
- **Journey** — school-to-university timeline
- **Contact** — form (opens your email app), GitHub, LinkedIn, Instagram

## Project structure
```
index.html
assets/
  css/style.css
  js/main.js
  img/hero-lines.webp, hero-tone.webp
```

## Run locally
Open `index.html` in a browser, or serve the folder:
```
python3 -m http.server 8000
```
then visit http://localhost:8000

## Deploy with GitHub Pages
1. Push these files to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
4. Your site goes live at `https://<your-username>.github.io/<repo-name>/`.

## Edit your content
- Projects and skills: the `DATA` object near the top of `assets/js/main.js`.
- Text, timeline, links and email: `index.html`.
- Colors and layout: `assets/css/style.css`.

## Credits
Fonts: Syne and Bricolage Grotesque via Google Fonts.
