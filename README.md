# Mila Cafe Website Recreation

A high-fidelity recreation of the Mila Cafe website (mila-cafe-one.vercel.app).

## Run Locally

```bash
# Option 1: Python
python3 -m http.server 8080

# Option 2: Node
npx serve .

# Option 3: PHP
php -S localhost:8080
```

Then open http://localhost:8080 in your browser.

## Project Structure

```
index.html          - Main page
css/styles.css      - All styles (fonts, layout, animations, responsive)
js/main.js          - GSAP animations, custom cursor, 3D viewer, scroll effects
assets/
  fonts/            - Fraunces + Archivo variable fonts (woff2)
  images/
    scenes/         - Hero video stills
    room/           - Restaurant interior photos (10 images)
    dishes/         - Dish photos (20 images)
  video/            - Hero video (1080p, 720p, mobile)
  models/           - 3D dish models (10 GLB files)
  favicon.ico       - Favicon
  icon.png          - PWA icon
  apple-icon.png    - Apple touch icon
```

## Features

- Full-screen cinematic hero with video background
- Scroll-driven circle reveal transition
- Interactive day-at-Mila section with 4 sign panels
- 3D dish viewer (model-viewer) with 10 scannable dishes
- Horizontal scroll-driven restaurant walkthrough (9 rooms)
- Animated hours clock with real-time display
- Custom cursor with hover states
- Lenis smooth scroll + GSAP ScrollTrigger animations
- Responsive: mobile, tablet, laptop, desktop
- Foil shimmer, grain overlay, sign depth effects

## External Dependencies

- GSAP 3.12.5 + ScrollTrigger (CDN)
- Lenis 1.1.14 (CDN)
- Google model-viewer 3.5.0 (CDN)
