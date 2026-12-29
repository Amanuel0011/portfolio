# Amanuel Andarge Bekele — Personal Portfolio

A responsive, dependency-free personal portfolio for **Amanuel Andarge Bekele**, Full-Stack Software Engineer.

## What's included

- Editorial-style hero with current work at Ducka Labs / Anchor Financials
- About section with core strengths
- Experience timeline: Ducka Labs, Ethiopian Artificial Intelligence Institute, INSA
- Ducka Labs portfolio covering Anchor Financials, Anchor Coffee ERP, pharmaceutical and aluminium ERPs, healthcare, education, pharmacy SaaS, real estate and construction
- Filterable selected-work grid (Finance / Industry / Enterprise / Public sector)
- Technical skills and education
- Downloadable CV (`assets/Amanuel_Andarge_Bekele_CV_AScI_2027.pdf`)
- Light / dark theme toggle with saved preference
- Mobile navigation, scroll reveal, scroll progress bar, copy-email button
- Responsive layout tuned for small phones, tablets, laptops and wide desktops (320px–1920px), with no horizontal overflow and reduced-motion support

## Files

```text
portfolio/
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    └── Amanuel_Andarge_Bekele_CV_AScI_2027.pdf
```

## Preview locally

No build step is required. Open `index.html` directly, or run a local server:

```bash
cd /home/aman/portfolio
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploying

The site is static, so it can be published as-is with GitHub Pages, Netlify, Vercel, or Cloudflare Pages.

- **GitHub Pages:** push the contents of this folder to a repository and enable Pages for the main branch.
- **Netlify / Vercel:** drag and drop this folder, or connect the repository with no build command and publish directory `.`.

## Editing notes

- Update the CV by replacing `assets/Amanuel_Andarge_Bekele_CV_AScI_2027.pdf`.
- Contact details and links live in `index.html`.
- Colours, typography and theme tokens live at the top of `styles.css`.
- Projects are plain HTML cards; add `data-category="finance|industry|enterprise|public"` to include a project in the filters.
