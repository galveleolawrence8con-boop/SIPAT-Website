# Homepage architecture

The SIPAT Corporate Website introduces APTIVARA Technologies’ financial market intelligence product and directs visitors to the separate SIPAT Member System once its approved destinations are configured. React renders a single homepage through `main.jsx` → `App.jsx` → `pages/Home.jsx`. Vite builds a static site in `dist/`.

- `components/layout/` contains the sticky header and footer. The header shares links and nested disclosures across desktop and mobile.
- `components/ui/` contains the shared wordmark, action links, section headings and SVG line icons.
- `sections/` owns each homepage section. The product device graphic is a static illustration with a visible caption.
- `content/homepage.js` centralizes repeated section copy. `config/site.js` centralizes navigation, ownership and the approved external destination slots.
- `index.css` imports the design tokens, global CSS, component CSS and section CSS. Shared page gutters and fluid section spacing set the homepage rhythm. Breakpoints live with the relevant component or section.
- `assets/branding/`, `assets/images/` and `assets/fonts/` hold bundled artwork and typefaces. `public/` holds stable filenames such as the favicon and crawler text. The hero’s responsive preload in `index.html` shares its candidates and sizes with `Hero.jsx`. Vite resolves both to the built files.

## Navigation

The homepage includes `#top`, `#markets`, `#product`, `#how-it-works`, `#customers`, `#subscriptions`, `#partnerships` and `#footer`. Legacy fragments `#home`, `#audience` and `#pricing` still resolve. Scroll padding leaves room for the sticky header. Direct visits to a fragment scroll after React mounts.

Product and Markets remain direct links. Their adjacent chevrons disclose existing homepage destinations. Market submenu links target the individual market strip entries. Both disclosures use native buttons with `aria-expanded` and `aria-controls`, and their children remain ordinary links. Escape closes the innermost disclosure and returns focus to its button. Mobile navigation contains scrolling inside the open panel, closes on selection or outside click, and resets when the layout crosses the desktop breakpoint. Choosing an internal link moves focus to its destination.

The corporate site uses regular external links for the Member System. Configure its approved destinations in `src/config/site.js`. Member authentication, account management, billing and dashboards live outside this application.

Responsive layout and interaction references used in this pass include [web.dev Learn Responsive Design](https://web.dev/learn/design/), the [WAI disclosure navigation pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/), [WCAG 2.2](https://www.w3.org/TR/WCAG22/) and [MDN’s reduced-motion guidance](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion).

## Proposed public sitemap

The approved scope is `/` and its section anchors. Five additional routes are proposed and await scope approval.

| Route | Status | Purpose and required inputs |
| --- | --- | --- |
| `/` | Current homepage | Introduce SIPAT, markets, workflow, customer segments and subscription options. |
| `/product/` | Proposed | Explain the product and confirmed capabilities, with approved desktop and mobile artwork and guidance for intended audiences. |
| `/markets/` | Proposed | Explain Forex, Equities, Indices, Commodities and Cryptocurrency. Clearly identify confirmed availability and planned coverage. |
| `/how-it-works/` | Proposed | Explain Data, Analyze, Explain and Understand, including data collection, analytical rules, factor interpretation, AI-assisted explanations and independent decision-making. |
| `/pricing/` | Proposed | Explain individual and institutional access using confirmed plan details, benefits and approved subscription destinations. |
| `/partnerships/` | Proposed | Describe institutional and educational opportunities for academies, schools, financial literacy organizations, trading communities and institutions. Use an approved inquiry destination. |

After approval, add a folder-based HTML entry and a React page module for each approved route. Register the HTML inputs in Vite’s `build.rolldownOptions.input` so each route produces its own `dist/<route>/index.html`. Reuse the layout, brand and UI components, tokens and content where appropriate. Centralize public URLs and keep existing homepage fragments usable. Give each page its own title, description and canonical URL when the production host is confirmed. Test built HTML, direct visits, refreshes, cross-page links and Back/Forward before publishing. [Vite multi-page build guide](https://vite.dev/guide/build.html#multi-page-app)

## Automated checks

`tests/e2e/home.spec.js` tests the built homepage with Playwright. The GitHub Actions workflow installs locked dependencies, runs lint and the static build, installs Chromium and runs the suite on pushes and pull requests.
