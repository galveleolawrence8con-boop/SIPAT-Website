# Homepage architecture

The SIPAT Corporate Website introduces APTIVARA Technologies’ financial market intelligence product and directs visitors to the separate SIPAT Member System once its approved destinations are configured. React renders a single homepage through `main.jsx` → `App.jsx` → `pages/Home.jsx`. Vite builds a static site in `dist/`.

- `components/layout/` contains the sticky header and footer. The header shares links and nested disclosures across desktop and mobile.
- `components/ui/` contains the shared wordmark, action links, section headings and SVG line icons.
- `sections/` owns each homepage section. The product device graphic is a static illustration with a visible caption.
- `content/homepage.js` centralizes repeated section copy. `config/site.js` centralizes navigation, ownership and the approved external destination slots.
- `index.css` imports the design tokens, global CSS, component CSS and section CSS. Breakpoints live with the relevant component or section.
- `assets/branding/`, `assets/images/` and `assets/fonts/` hold bundled artwork and typefaces. `public/` holds stable filenames such as the favicon and crawler text. The hero’s responsive preload in `index.html` shares its candidates and sizes with `Hero.jsx`. Vite resolves both to the built files.

## Navigation

The homepage includes `#top`, `#markets`, `#product`, `#how-it-works`, `#customers`, `#subscriptions`, `#partnerships` and `#footer`. Legacy fragments `#home`, `#audience` and `#pricing` still resolve. Scroll padding leaves room for the sticky header. Direct visits to a fragment scroll after React mounts.

Product and Markets remain direct links. Their adjacent chevrons disclose existing homepage destinations. Market submenu links target the individual market strip entries. Both disclosures use native buttons with `aria-expanded` and `aria-controls`, and their children remain ordinary links. Escape closes the innermost disclosure and returns focus to its button. Mobile navigation contains scrolling inside the open panel, closes on selection or outside click, and resets when the layout crosses the desktop breakpoint. Choosing an internal link moves focus to its destination.

The corporate site uses regular external links for the Member System. Configure its approved destinations in `src/config/site.js`. Member authentication, account management, billing and dashboards live outside this application.

Responsive layout and interaction references used in this pass include [web.dev Learn Responsive Design](https://web.dev/learn/design/), the [WAI disclosure navigation pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/), [WCAG 2.2](https://www.w3.org/TR/WCAG22/) and [MDN’s reduced-motion guidance](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion).
