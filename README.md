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
- src/Motion.jsx draws the portrait mask, scan and pointer trail, contour fields and responsive canvas lifecycle.
- src/Transitions.jsx coordinates Lenis wheel scrolling, native touch scrolling, sticky panels, checkerboard wipes, staggered text, timeline progress and the six-second circuit lap.
- src/Projects.jsx contains the six-project gallery. Each project in src/profile.js uses a matching eight-second muted MP4 and JPG poster in public/work. Only the live field enables a live site link. The Space Shooter teaser is an illustration.
- src/styles.css controls layout, typography, animation and reduced motion.
- public contains the fonts, licenses, portrait and résumé. For a different pose update the silhouette in profile.js. Coordinates use a 540 by 675 reference frame.

The contact form opens a draft in the visitor's email app. It does not store messages. Update the displayed phone number and telephone link in main.jsx together.

## Checkered transition

Open the site with #race appended to preview the car crossing the ribbon. The guided tour pauses at the same transition. Scrolling back to the top rearms the next pass. Reduced motion keeps the car stationary. The custom car illustration is in public/formula.svg. Adjust pass duration in src/RaceRibbon.jsx and lane height in src/styles.css.

## Vercel setup

Extract this ZIP and use the folder containing package.json and vercel.json as the project root. Import that folder via Git or use the Vercel CLI from the folder. Use Node 22.12+ or 24. Vite generates dist during the build. The preview and Vercel build use the same Vite project.

The site loads one responsive WebP portrait, local WOFF2 fonts, the car SVG and compiled JS and CSS. The résumé is linked separately. Keep the two WebP images at 4:5, with identical framing. Use 720 × 900 and 1080 × 1350 respectively. The mobile portrait settles into a static image after its entrance to conserve battery. Desktop supports pointer effects. The race runs on both, subject to reduced motion preferences.

The one-year browser cache applies only to hashed files under assets. If replacing fonts, portraits or the car illustration and immediate updates are needed, change their filenames and references. Review the bio in src/main.jsx and the profile links in src/profile.js before publishing.


## Transition checks

- Open the home page and scroll to Skills. The car crosses once. Reverse to the top to rearm it. Advance slowly to see the checkerboard dissolve.
- At widths under 640px, the outgoing panel only darkens. Wider layouts scale to 90% and darken up to 55%. Taller panels reach their last line before they pin.
- Expand Machine learning and continue to Experience. The year digits rise separately, and the marker follows the timeline to its last entry.
- Open a project preview, choose Discuss project, and check the subject in Contact. Back to top returns to the first panel.
- Enable reduced motion to use native scrolling with static, immediately visible content. Use #tour for the guided tour or #race for the first transition.
