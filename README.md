# MD Jamil | React portfolio

Use Node.js 22.12+ or 24 with npm. Run these commands in the extracted folder.

    npm ci
    npm run dev

Open the local address printed by Vite. Click Play tour or append #tour to the address. Scroll to pause, use the controls to resume or exit, and press Escape to close. Reduced motion starts the tour paused.

## Production and deployment

    npm run build
    npm run preview

The built site is in dist. Serve it over HTTP. For Vercel use the Vite preset, the project root, npm run build and dist. No environment variables or database are required. Check your public contact information and PDF before making a deployment public.

## Editing

- src/main.jsx contains the navigation, sections, contact form and tour.
- src/profile.js contains contacts, skills, education, work history, project descriptions and the photo outline.
- src/Motion.jsx draws the portrait mask, scan and pointer trail, contour fields and scrolling effects.
- src/Projects.jsx contains three small illustrative interactions using local sample data. The classification example illustrates preprocessing only. No trained model or external service runs here.
- src/styles.css controls layout, typography, animation and reduced motion.
- public contains the fonts, licenses, portrait and résumé. For a different pose update the silhouette in profile.js. Coordinates use a 540 by 675 reference frame.

The contact form opens a draft in the visitor's email app. It does not store messages. Update the displayed phone number and telephone link in main.jsx together.

## Checkered transition

Open the site with #race appended to preview the car crossing the ribbon. The guided tour pauses at the same transition. Scrolling back to the top rearms the next pass. Reduced motion keeps the car stationary. The custom car illustration is in public/formula.svg. Adjust pass duration in src/RaceRibbon.jsx and lane height in src/styles.css.

## Vercel setup

Extract this ZIP and use the folder containing package.json and vercel.json as the project root. Import that folder via Git or use the Vercel CLI from the folder. Use Node 22.12+ or 24. Vite generates dist during the build. The standalone HTML preview is for offline viewing only.

The site loads one responsive WebP portrait, local WOFF2 fonts, the car SVG and compiled JS and CSS. The résumé is linked separately. Keep the two WebP images at 4:5, with identical framing. Use 720 × 900 and 1080 × 1350 respectively. The mobile portrait is static for lower battery and CPU use. Desktop supports pointer effects. The race runs on both, subject to reduced motion preferences.

The one-year browser cache applies only to hashed files under assets. If replacing fonts, portraits or the car illustration and immediate updates are needed, change their filenames and references. Review the bio in src/main.jsx and the profile links in src/profile.js before publishing.
