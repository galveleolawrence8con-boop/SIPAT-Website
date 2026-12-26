# SIPAT website QA

## Phase 7 build and automated regression

| Check | Result |
| --- | --- |
| Runtime | Node.js 22.24.0 LTS and npm 10.9.9 for local verification |
| Clean dependencies | `npm ci` passed in an isolated checkout against the exact candidate lockfile with Playwright 1.64.1 as a development dependency. |
| Lint and build | `npm run lint` and `npm run build` passed. Vite generated one public HTML entry, `dist/index.html`. |
| Production output | JavaScript 234.91 kB (73.54 kB gzip), CSS 18.37 kB (4.97 kB gzip). |
| Preview | Vite’s production preview returned HTTP 200 at `http://127.0.0.1:4192/`. |
| Browser suite | `npm run test:e2e` passed all 19 Chromium tests against a production build. |

The browser suite checks the six homepage sections, transparent wordmark, favicon, hero image, valid fragment targets, desktop disclosures, mobile navigation, direct fragment visits and reloads. It fails on browser errors, failing HTTP responses, clipped content or horizontal overflow. It covers the 13 requested widths from 320 through 3440px and two landscape sizes. Test failure artifacts are saved under the ignored `output/playwright/test-results/` directory. The GitHub Actions workflow runs the locked install, lint, build and Chromium suite for pushes and pull requests.

## Responsive and accessibility verification

Chrome 159, Edge 159, Playwright Firefox 157 and Playwright WebKit 27.2 completed a supplemental browser matrix with zero page errors, console errors or failing HTTP responses.

| Group | Tested width × height in CSS pixels |
| --- | --- |
| Phones | 320 × 568, 360 × 800, 375 × 812, 390 × 844, 414 × 896, 430 × 932 |
| Tablets | 640 × 900, 768 × 1024, 820 × 1180, 1180 × 820 |
| Laptop and desktop | 1024 × 768, 1280 × 720, 1366 × 768, 1440 × 900, 1536 × 864 |
| Large desktop | 1920 × 1080, 2560 × 1440, 3440 × 1440 |
| Additional landscape checks | 568 × 320, 844 × 390, 1024 × 390 |

Chrome also passed a 19-width resize sweep around the section layout and navigation breakpoints. Chromium at 200% browser zoom reflowed to 632 × 402 CSS pixels. The menu still opened and closed, and a separate 200% root text enlargement at that zoom produced no horizontal overflow.

Verified keyboard focus order, Escape and outside-click dismissal, destination focus, sticky-header clearance, legacy anchor visits and reduced-motion behavior. WebKit’s Tab preference skips anchors in the harness, so link focus was set before testing keyboard activation and dismissal there. Native Safari, physical devices and screen readers were outside these runs. The Sign In, Get Started and View Subscription Plans actions still show unavailable states because approved destinations are pending.

## Visual comparison

Reviewed the original mockup and Phase 7 full-page captures at 390, 768, 1024, 1440, 1920 and 3440px plus landscape and zoom captures. The local files are under `output/playwright/` as `phase7-*.png`.

| Section | Guide mockup y-range at 1024px | Phase 7 render y-range at 1024px |
| --- | --- | --- |
| Header | 0–55 | 0–64 |
| Hero | 55–427 | 64–512 |
| Markets | 427–503 | 512–627 |
| Product | 503–920 | 627–1183 |
| Workflow | 920–1146 | 1183–1634 |
| Customers | 1146–1354 | 1634–2024 |
| Subscriptions | 1354–1536 | 2024–2400 |
| Footer | Outside the reference | 2400–2693 |

The revised page follows the mockup’s section order, photographic hero, market strip and laptop-and-phone composition. More vertical space and larger type are intentional. The hero photo and device artwork remain development visuals pending approved replacements.

## Lighthouse

Lighthouse 13.9.1 measured the built local preview in Chrome’s simulated mobile and desktop profiles. Local reports are saved alongside the screenshots.

| Metric | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 66 | 66 |
| Largest Contentful Paint | 1.4 s | 0.4 s |
| Total Blocking Time | 50 ms | 0 ms |
| Cumulative Layout Shift | 0 | 0.001 |

A cold 390px Chrome visit requested one hero candidate, the 420px WebP. Lighthouse marked the preview non-indexable because it uses `noindex, nofollow`. Final SEO validation depends on the approved production domain and publishing setup.

## Phase 8 multi-page route checks

The five informational routes are now separate Vite HTML entries and use a shared React page layout. `npm.cmd run lint` and `npm.cmd run build` passed, and the production build contains `dist/index.html` plus each route’s `index.html`. Product, Markets and Pricing were opened directly in the local production preview; the inspected preview page had no captured browser console errors.

The expanded 24-test Playwright suite was attempted, but no test reached its assertions because the configured Chromium headless-shell executable is missing at `C:\Users\David\AppData\Local\ms-playwright\chromium_headless_shell-1248\chrome-headless-shell-win64\chrome-headless-shell.exe`. Reinstall the matching Playwright browser and rerun `npm run test:e2e` before release. This is an environment blocker, not a passing browser regression result.

All new pages remain `noindex, nofollow`. Product screenshots, live feature and market availability, subscription prices and terms, official partnership/contact destinations, canonical URLs and the production host remain release dependencies.
