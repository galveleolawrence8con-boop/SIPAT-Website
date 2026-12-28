# Website architecture

The SIPAT Corporate Website introduces APTIVARA Technologies’ financial market intelligence product and directs visitors to the separate SIPAT Member System once its approved destinations are configured. React renders the homepage and five standalone informational routes through `main.jsx` → `App.jsx` → route page modules. Vite builds a static multi-page site in `dist/`.

- `components/layout/` contains the sticky header and footer. The header shares links and nested disclosures across desktop and mobile.
- `components/ui/` contains the shared wordmark, action links, section headings and SVG line icons.
- `sections/` owns each homepage section. The product artwork labels sample data on both device screens and includes descriptive alt text.
- `content/homepage.js` centralizes repeated section copy. `config/site.js` centralizes navigation, ownership and the approved external destination slots.
- `index.css` imports the design tokens, global styles, component styles, and page and section styles. `main.jsx` loads `styles/phone.css` after the base stylesheet so Vite serves both in development and the phone rules take precedence where they apply.
- `assets/branding/`, `assets/images/` and `assets/fonts/` hold bundled artwork and typefaces. `public/` holds stable filenames such as the favicon and crawler text. The hero’s responsive preload in `index.html` shares its candidates and sizes with `Hero.jsx`. Vite resolves both to the built files.

## Navigation

The homepage retains `#top`, `#markets`, `#product`, `#how-it-works`, `#customers`, `#subscriptions`, `#partnerships` and `#footer`. Legacy fragments `#home`, `#audience` and `#pricing` still resolve. Product, Markets, How It Works, Pricing and Partnerships also have standalone routes. The Markets submenu links to category anchors such as `/markets/#forex`. Scroll padding leaves room for the sticky header. Direct visits and browser history changes scroll and move focus to the fragment after React renders it. Legacy fragments focus the current section.

Product and Markets are direct route links. Their adjacent chevrons disclose related destinations. Market submenu links, the market index and the footer target the same asset-class sections on `/markets/`. The Product submenu links to How It Works and the homepage customer section. Both disclosures use native buttons with `aria-expanded` and `aria-controls`, and their children remain ordinary links. Escape closes the innermost disclosure and returns focus to its button. Mobile navigation contains scrolling inside the open panel, closes on selection or outside click, and resets when the layout crosses the desktop breakpoint.

The corporate site uses regular external links for the Member System. Configure its approved destinations in `src/config/site.js`. Member authentication, account management, billing and dashboards live outside this application.

Responsive layout and interaction references used in this pass include [web.dev Learn Responsive Design](https://web.dev/learn/design/), the [WAI disclosure navigation pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/), [WCAG 2.2](https://www.w3.org/TR/WCAG22/) and [MDN’s reduced-motion guidance](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion).

## Phone layout

The phone layout applies below `48rem` (768 CSS pixels at the default 16px font size). It also applies below `62rem` (992px) when the screen is at most `30rem` (480px) tall and the primary pointer is coarse. That second condition covers wider phones in landscape. From `40rem` (640px) in the short touch layout, the hero can place copy and photography side by side.

All layouts share the same routes and semantic content. On phones, the homepage presents Forex first, stacks the product copy above the artwork, and uses a vertical workflow. How It Works and Pricing expose phone-specific jump links to their first content sections. The menu closes with its button, a backdrop tap, or Escape and restores focus to the appropriate control.

## Public sitemap

The approved informational scope includes `/` and five additional standalone routes. Member authentication, account management, billing and dashboards remain outside this application.

| Route | Status | Purpose and required inputs |
| --- | --- | --- |
| `/` | Current homepage | Introduce SIPAT, markets, workflow, customer segments and subscription options. |
| `/product/` | Implemented | Explain SIPAT’s research-first approach and documented product direction. Product artwork and live feature availability remain subject to confirmation. |
| `/markets/` | Implemented | Explain Forex, Equities, Indices, Commodities and Cryptocurrency. Distinguish the initial Forex focus from roadmap categories whose availability is unconfirmed. |
| `/how-it-works/` | Implemented | Explain Data, Analyze, Explain and Understand, including analytical factors, AI-assisted explanations and independent decision-making. |
| `/pricing/` | Implemented | Explain individual and institutional access categories without inventing prices, benefits or purchase destinations. |
| `/partnerships/` | Implemented | Describe potential educational and institutional collaboration areas. An official inquiry destination is still pending. |

Each route has a folder-based HTML entry and a React page module. Vite registers these entries in `build.rolldownOptions.input`, producing `dist/<route>/index.html`. Routes reuse the shared layout, brand, UI components, tokens and content. Each HTML entry has a page-specific title, description and social metadata; canonical URLs remain unset until the production host is confirmed. Validate built HTML, direct visits, refreshes, cross-page links and Back/Forward before publishing. [Vite multi-page build guide](https://vite.dev/guide/build.html#multi-page-app)

## Automated checks

`tests/e2e/home.spec.js` tests all six built HTML entries with Playwright, including route links, deep links, image candidates, keyboard and touch navigation, and layouts up to 3440px. The GitHub Actions workflow installs locked dependencies, runs lint and the static build, installs Chromium and runs the suite on pushes and pull requests.

## Comprehensive refinement

`ContentPage` owns the shared header, footer, intro and fragment focus. Each route owns its content structure. Product pairs the device artwork with a five-factor research list and a scorecard explanation. Markets has a jump index, Forex pair definitions and a separate roadmap. How It Works follows an ordered process and uses an illustrative EUR/USD example. Pricing compares access options, and Partnerships uses an editorial list with one inquiry area. Each HTML entry owns its metadata, and the shared route resolver handles both folder URLs and explicit `index.html` URLs.

The homepage has a photographic `picture` with a mobile crop. Its media conditions and candidates match the two preload links. Product reuses the device in its first section and preloads one responsive asset. Homepage pricing and partnership links lead to the informational routes while official signup, purchase and inquiry destinations are pending.
