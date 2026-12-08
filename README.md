# Image Gallery UI Upgrade

A complete responsive reconstruction of the supplied **IMAGE GALLERY UI UPGRADE** video (12.43 seconds).

## What the source video shows
- Title: **IMAGE GALLERY UI UPGRADE**
- Subtitle: **HTML | CSS**
- Basic Gallery UI: six landscape images arranged in a three-column, two-row grid with a subtle reflection/shadow underneath.
- Premium Gallery UI: a three-column masonry-style layout containing:
  - Mountain Lake — Nature
  - Riverside — Night
  - Midnight Ocean — Ocean
  - Green Hills — Nature
  - Forest Road — Forest
  - Snow Mountain — Travel
- Each premium card has a circular heart/favorite control and a gradient title/category overlay.
- Explore Gallery button.
- HTML and CSS code preview panels.

## Interactions implemented
- Click a Basic or Premium image to open a full-screen lightbox.
- Previous/Next controls and keyboard arrow navigation in the lightbox.
- Escape, close button or backdrop click closes the lightbox.
- Favorite heart buttons toggle independently and expose their state using `aria-pressed`.
- Explore Gallery scrolls to the Premium gallery.
- Responsive masonry-style layout for desktop and mobile.
- Local image assets extracted from the uploaded video frames; no external image hosting required.

## Run locally
No dependencies or build step required:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project structure
```text
image-gallery-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── images/
│   ├── mountain-lake.jpg
│   ├── midnight-ocean.jpg
│   ├── forest-road.jpg
│   ├── riverside.jpg
│   ├── green-hills.jpg
│   └── snow-mountain.jpg
└── README.md
```

## Source fidelity
The video visibly includes an HTML gallery item with image, favorite button and title/category content, plus CSS hover effects such as `translateY(-8px)` and `scale(1.08) rotate(3deg)`. The project implements these visible patterns. The full original source code in the small code panels is not readable line-by-line, so this is a complete runnable reconstruction rather than a byte-for-byte extraction. The included local image files are crops of the landscape images visible in the uploaded video.
