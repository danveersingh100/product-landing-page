# Halo: Product Landing Page
# RENDER LINK
https://product-landing-page-z6be.onrender.com/

A responsive landing page for "Halo", a fictional ceramic pour-over coffee set.

## Features
- Column-based layout (2-column and 3-column grids using CSS Grid and Flexbox)
- Sections: header, hero, features, product showcase, how it works, pricing, FAQ, call to action, footer
- Images cropped with `object-fit: cover` and `aspect-ratio`, no distortion
- Fully responsive (desktop, tablet, mobile)
- Newsletter form with validation (empty and invalid email messages)
- Accessible: semantic HTML, alt text, visible keyboard focus, reduced-motion support

## Tech stack
HTML5, CSS3, vanilla JavaScript (no frameworks or build tools needed)

## How to run
1. Clone the repo: `git clone https://github.com/danveersingh100/product-landing-page.git`
2. Open the folder in VS Code
3. Open `index.html` in a browser (or use the Live Server extension)

## Project structure
```
├── index.html
├── style.css
├── script.js
├── images/
├── screenshots/
├── .gitignore
└── README.md
```

## Testing
| Test | Result |
|---|---|
| Page opens with no console errors (Chrome DevTools) | Pass |
| Layout at 1440px, 1024px, 768px, 375px widths | Pass |
| Images stay cropped without stretching at all widths | Pass |
| All nav links scroll to the correct section | Pass |
| Email form: empty input shows error | Pass |
| Email form: "abc" shows invalid-format error | Pass |
| Email form: valid email shows success message | Pass |
| Keyboard: Tab reaches all links and buttons with a visible focus ring | Pass |
| Tested in Chrome and Firefox | Pass |





## Author
Danveer Singh | Intern ID: SMI87170
