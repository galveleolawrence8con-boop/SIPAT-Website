# SIPAT homepage QA

## Build and preview

| Check | Result |
| --- | --- |
| Runtime | Node.js 22.24.0 LTS and npm 10.9.9 |
| Clean dependencies | `npm ci` passed in an isolated directory using the tracked package manifest and lockfile with the local npm cache. React and React DOM 19.3.1, Vite 8.4.5 and ESLint 10.17.0 resolved. |
| Lint | `npm run lint` passed. |
| Production build | `npm run build` passed and generated `dist/`. JavaScript measured 235.54 kB (73.65 kB gzip). CSS measured 19.78 kB (5.31 kB gzip). |
| Preview | `npm run preview -- --port 4192 --strictPort` served the built homepage with HTTP 200 at `http://127.0.0.1:4192/`. |

## Browsers and viewport coverage

Chrome 159, Edge 159, Playwright Firefox 157 and Playwright WebKit 27.2 passed the same 21 viewport sizes. The matrix checked all sections and both brand fonts, logo transparency, hero loading, layout clipping, horizontal overflow, desktop navigation fit and the mobile breakpoint. Every run finished with zero page errors, console errors or failing HTTP responses.

| Group | Tested width × height in CSS pixels |
| --- | --- |
| Phones | 320 × 568, 360 × 800, 375 × 812, 390 × 844, 414 × 896, 430 × 932 |
| Tablets | 640 × 900, 768 × 1024, 820 × 1180, 1180 × 820 |
| Laptop and desktop | 1024 × 768, 1280 × 720, 1366 × 768, 1440 × 900, 1536 × 864 |
| Large desktop | 1920 × 1080, 2560 × 1440, 3440 × 1440 |
| Landscape and short-height checks | 568 × 320, 844 × 390, 1024 × 390 |

Chrome also passed a live resize sweep at 639, 641, 767, 769, 799, 801, 847, 849, 990, 991, 992, 993, 1000, 1105, 1700, 1823, 1825, 2048 and 2800px wide.

Chromium at 200% browser zoom reflowed from 1264 × 805 to 632 × 402 CSS pixels with menu operation and no horizontal overflow. An additional 200% root text enlargement at that zoom initially uncovered overflow in the four-column workflow and three-column customer grid. A container breakpoint and a font-relative card minimum resolved it, and the combined check passed on rerun.

## Navigation and accessibility

- Verified skip-to-content, desktop Product and Markets disclosures, keyboard activation, nested Escape behavior, restored focus, outside-click dismissal, destination focus and accurate expanded states.
- Verified mobile menu open and close behavior, scroll containment, link selection and reset at the desktop breakpoint.
- Verified both hero links, section and individual market anchors, Partnerships and legacy fragments. Direct fragment visits cleared the sticky header.
- Verified reduced motion and native Tab order in Chrome, Edge and Firefox. WebKit’s default Tab preference skipped anchors, so link focus was set before exercising keyboard activation and dismissal there.
- Tested unavailable states for Sign In, Get Started and View Subscription Plans. Official destination checks remain pending.
- Testing used Windows and viewport emulation. Native Safari, physical devices and screen readers were outside the completed runs.

## Visual comparison

Reviewed full-page renders at 390, 768, 1024, 1440, 1920 and 3440px, landscape captures and a 200% zoom capture. They are under the ignored `output/playwright/` folder as `refined-*.png`. The local `sipat-logo-proof.png` shows the transparent wordmark against Forest Black, Deep Green and Porcelain. The original guide artwork was used for comparison and remains outside the repository.

| Section | Guide mockup y-range | Final 1024px render y-range |
| --- | --- | --- |
| Header | 0–55 | 0–55 |
| Hero | 55–427 | 55–427 |
| Markets | 427–503 | 427–523 |
| Product | 503–920 | 523–934 |
| Workflow | 920–1146 | 934–1179 |
| Customers | 1146–1354 | 1179–1385 |
| Subscriptions | 1354–1536 | 1385–1581 |
| Footer | Outside the reference | 1581–1856 |

The market availability note, illustrative-preview caption and pending-plan status contribute to the extra height. The development photo, illustrative device content and unavailable access actions remain visible differences from the mockup. The reference’s header and hero boundaries match at 1024px.

## Lighthouse

Lighthouse 13.9.1 measured the built local preview in Chrome’s mobile and desktop profiles. The raw reports are saved locally alongside the screenshots.

| Metric | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 66 | 66 |
| Largest Contentful Paint | 1.5 s | 0.4 s |
| Total Blocking Time | 0 ms | 0 ms |
| Cumulative Layout Shift | 0.016 | 0.004 |

The responsive hero preload passed the LCP resource-discovery audit. A separate cold Chrome visit at 390px requested one candidate, the 420px WebP. Lighthouse reported the preview as non-indexable because it deliberately uses `noindex, nofollow`. Final SEO validation depends on the approved production domain, metadata and publishing decision.
