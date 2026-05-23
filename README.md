# Harris Creek Tree Services — Website

Marketing website for Harris Creek Tree Services (Waco, TX). Built with Vite, HTML/CSS, and TypeScript.

## Pages

| Page | Path |
|------|------|
| Home (landing) | `/` |
| Tree Trimming | `/pages/tree-trimming/` |
| Post-Storm Pruning | `/pages/post-storm-pruning/` |
| Debris Removal | `/pages/debris-removal/` |
| Tree Felling & Removal | `/pages/tree-felling/` |
| About Us | `/pages/about/` |

## Development

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Stop dev server
# Ctrl+C in the terminal

# Production build (outputs to dist/)
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
├── index.html                  # Home page
├── pages/
│   ├── about/index.html
│   ├── debris-removal/index.html
│   ├── post-storm-pruning/index.html
│   ├── tree-felling/index.html
│   └── tree-trimming/index.html
├── src/
│   ├── main.ts                 # Entry point (nav + footer)
│   ├── components/
│   │   ├── nav.ts              # Navigation bar + hamburger menu
│   │   └── footer.ts           # Shared footer
│   ├── styles/
│   │   ├── global.css          # Imports + shared utilities
│   │   ├── variables.css       # Colors, fonts, spacing
│   │   ├── reset.css           # CSS reset
│   │   ├── nav.css             # Navigation styles
│   │   ├── home.css            # Home page styles
│   │   └── footer.css          # Footer styles
│   └── assets/
│       └── images/             # Logo, photos, icons go here
├── vite.config.ts              # Multi-page Vite config
└── package.json
```

## Placeholders

These items are using placeholder styling until real assets are provided:

- **Background photos** — hero, services section, about section (currently green gradients)
- **Logo** — circular placeholder in nav, hero, and CTA
- **"Why Harris Creek" icons** — 4 circular placeholders (local badge, pricing, crew, affordable)
- **Google Form link** — "Start Your Estimate" buttons point to a dummy URL

## Fonts

Primary heading font: Goudy Old Style (with fallbacks to Palatino/Georgia/serif).
