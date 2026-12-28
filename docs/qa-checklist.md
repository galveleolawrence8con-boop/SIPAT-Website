# SIPAT quality assessment

## Phase 4 final review against `0c9c9c8`

28 December 2026 · `feature/ui-ux-refinement`. The tree was clean at the start. The previous Forex icons and framed inquiry panel were already committed in this checkpoint. This pass changes CSS and the QA record only.

### Visual decisions

| Area | Result |
| --- | --- |
| Home | The workflow uses the shared standard padding. At 1440px each side decreased from 89px to 72px. The existing four centered stages, green-to-lime progression, standalone icons and mobile order remain. The hero label stays porcelain over the photograph, and the audience keeps its spacious layout and muted icons as in the reference. |
| Product | The five perspectives use the same padding adjustment. The introduction remains centered. Five equal columns fit from 75rem, with fewer columns on smaller screens. The research tools, scorecard and actions retain their hierarchy. |
| Markets | A shared lime eyebrow identifies the page. The jump navigation retains a separate muted label. The initial Forex focus, confirmation note and roadmap keep their distinct sections. |
| How It Works | The page eyebrow uses the same treatment. The shared heading scale, numbered workflow and hypothetical example remain intact. |
| Pricing | The common eyebrow rule replaces a Pricing-only rule. The left-aligned hero, secondary product link, equal access cards, pending notice and disabled subscription control are unchanged. |
| Partnerships | The title is 6% larger from 58rem, about 60px at 1440px. The collaboration introduction stays centered beside the four categories. The closing section at 1440px is 376px tall, down from 442px. The icon, balanced notice and actions share the same panel, separate from the footer. |
| Footer | Three equal link columns share the desktop grid with branding. At 1440px the brand track changed from 296px to 279px. The column starts are 88, 416, 744 and 1073px. The original site devoted about 40% to branding. Restoring that split would enlarge the gap the brief asks to reduce. Mobile grouping and the attribution divider are unchanged. |

The Team Task Implementation Guide (001, 003, 004, 006 and Appendix D) and Product Familiarization Guide (01, 05–09) establish the brand, content limits, section sequence, external system boundary and QA requirements. The spacing, informational eyebrow color, title increase and column sizing are presentation decisions. The earlier compliance matrix below still applies. The homepage-only specification and on-page hero links differ from the six existing routes and their destinations. This pass preserves the current routes as requested. Team confirmation, public-use asset clearance and official member, subscription and inquiry destinations remain pending.

### Verification and evidence

- `npm run lint`, `npm run build`, all 60 unchanged Playwright tests and `git diff --check` passed on Node 22.24.0 and npm 10.9.9.
- Chromium 156 and Edge 159 each checked 180 layouts. Each route ran at 24 widths between 320 and 3440px, including 844px landscape, and at 200% root text at 320, 390, 768, 1024, 1440 and 1536px. An experimental arrow offset extended 11px past workflow item bounds. Restoring the existing placement resolved it. No final page overflow, clipping, checked component collisions, broken image loads or browser errors were detected.
- Chromium followed all 20 distinct linked paths and fragments, including skip links and fragment focus. Both browsers exercised keyboard focus, Escape, smooth scrolling, hover, mobile disclosure navigation and the active and disabled inquiry actions. Checked heading order, labels, disabled descriptions, decorative icons, reduced motion and header/footer alignment. Sampled solid-background text reached at least 6.14:1. The photographic hero was reviewed visually.
- On all six routes, rendered text, metadata, IDs, image alternatives, link destinations and disabled descriptions matched the checkpoint. All 10 images matched `6953603`, `0c9c9c8` and the production build byte for byte. The Pricing heading font-swap regression passed.
- Open `output/playwright/phase4-0c9c9c8/comparison.html` locally. Reviewed the six rendered routes at 390, 768 and 1440px. The gallery includes the original site, pre-pass and final full pages, 27 paired section captures and 10 interaction or enlarged-text views. All 118 images loaded. Browser matrices, navigation checks and preservation data remain in the ignored evidence directory.
- Firefox and WebKit were unavailable. Native Safari, physical devices, manual assistive technology and a deployed host remain untested. These results do not certify WCAG conformance or authorize release.

### Production preview

Lighthouse 13.9.1 ran on the local Vite production preview using headless Chromium 156 and simulated mobile and desktop profiles. Pairs below show mobile / desktop. Each of the 12 initial runs scored 100 for Accessibility and Best Practices, and 66 for SEO. The review-only `noindex` directive prevents crawling. Keep it until release approval.

| Page | Performance | LCP (s) | CLS | TBT (ms) |
| --- | --- | --- | --- | --- |
| Home | 97 / 100 | 1.744 / 0.334 | 0 / 0.00021 | 181 / 21 |
| Product | 95 / 100 | 1.585 / 0.355 | 0.00794 / 0.00483 | 230 / 30 |
| Markets | 80 / 100 | 1.903 / 0.215 | 0 / 0.00037 | 742 / 41 |
| How It Works | 91 / 100 | 0.773 / 0.219 | 0 / 0.00206 | 388 / 20 |
| Pricing | 76 / 100 | 0.818 / 0.225 | 0 / 0.00021 | 1234 / 28 |
| Partnerships | 96 / 100 | 0.764 / 0.214 | 0.05383 / 0.00021 | 214 / 18 |

The first mobile Pricing trace included a 697ms unattributed task. The Markets trace included a 663ms shared bundle task. Repeating those two audits on the same build gave Pricing 97 Performance (1.506s LCP, 0.00360 CLS, 195ms TBT) and Markets 96 (1.505s, 0, 218ms). Their earlier checkpoint scores were 93 and 95. The large blocking times did not reproduce. Confirm performance on representative phones before release. See `lighthouse-results.json` in the local gallery folder for both runs.

## Phase 4 visual review against `bb5261d`

28 December 2026 · Local review on `feature/ui-ux-refinement`. Open `output/playwright/phase4-bb5261d/comparison.html` locally. It pairs 28 captures per build and includes 10 additional interaction and text enlargement captures. Full pages use 390, 768 and 1440px. The two sections also have 320 and 3440px comparisons.

The design choices in this pass are the Forex symbol mapping and the contained inquiry panel. The guides specify brand and accessibility requirements. They do not specify these two subpage compositions. No release approval is implied.

### Guide review

Team references are to the SIPAT Team Task Implementation Guide. Product references are to the SIPAT Product Familiarization Guide.

| Item | Status | Evidence or decision |
| --- | --- | --- |
| Brand colors | Compliant | Team 001, Product 09. The six brand tokens are unchanged. Both areas reuse lime, surface and line tokens. |
| Typography | Compliant | Product 09. Space Grotesk remains the interface font. IBM Plex Mono remains available for financial figures and is used for the currency example. |
| Logo | Compliant | Team 004. The original WebP, favicon and proportional sizing are intact. |
| Image integrity | Compliant | Team 004. All ten images match `6953603`, Phase 3 and the production output. |
| Icon source approval | Unable to verify | Team 004. The existing inline set is documented in the asset inventory. Bars, paired copies of the arrow and the eye use its existing paths. The preferred dollar and globe are absent. Formal approval of individual symbols is undocumented. |
| Homepage order | Compliant | Team 003 and Appendix D. Header, hero, markets, product, workflow, audiences, access and footer remain in sequence. |
| Navigation structure | Requires team approval | Team 003 specifies homepage anchors for the hero and navigation. The six-page brief retains the original navigation, existing anchors and standalone links. |
| Existing route scope | Requires team approval | Team section 1 and Appendix B describe one public page. Product 08 describes a broader visitor journey. The six existing entries remain unchanged as directed. |
| Button states | Compliant | Team 003. View access options links to Pricing. The inquiry action has a visible explanation, no href and an accessible description. |
| Responsive design | Compliant | Team 003 and 006. Tested layouts reflow across the requested widths. With enlarged text below 20rem of available width, descriptions use the panel width to avoid splitting words. |
| Financial disclosures | Compliant | Product 01, 02 and 05. Independent judgment, the hypothetical scenario, illustration captions and research disclaimer remain intact. |
| Product claims | Compliant | Product 05–07. No new copy, prices, performance claims or data. Operational verification and publication clearance remain with the product team. |
| Release qualifications | Compliant | Team 003, Product 01 and 08. Initial Forex focus, release confirmation, roadmap and pending terms are unchanged. |
| Unavailable functionality | Requires team approval | Team 003 and Product 08. Official member, subscription and inquiry destinations are missing. Their disabled states are appropriate for review. External handoff remains unverified. |
| Minimalist direction | Compliant | Product 09. The panel uses a single bordered surface. No patterns, added effects or animation. |

### Verification

- Node 22.24.0, npm 10.9.9. Lint, Vite production build, `git diff --check` and all 60 existing Playwright Chromium tests passed. The temporary baseline bundle was archived after ESLint scanned its generated JavaScript. The lint configuration and tests are unchanged.
- Chromium 156 and Edge 159 each checked 138 layouts across six pages at 320, 360, 375, 390, 575, 576, 735, 736, 768, 844 (landscape), 991, 992, 1024, 1280, 1440, 1920, 2560 and 3440px, plus 200% root text at 320, 390, 768, 1024 and 1440px. No detected overflow, clipping, selected component overlaps, missing targets, failed assets or browser errors.
- Checked heading order, control names, decorative SVGs, disabled semantics, keyboard focus, menu dismissal, mobile navigation, reduced motion and smooth fragment scrolling. The smallest sampled text contrast on a solid background was 6.14:1. Lime against the panel measured 11.23:1. The photographic hero was visually reviewed. These checks do not establish full accessibility compliance.
- Compared text, metadata, IDs, links, image alt text and disabled descriptions on every route. All matched. Home, Product, How It Works and Pricing captures were byte-identical at all three comparison widths. The Pricing font-swap regression passed.
- Local artifacts under `output/playwright/phase4-bb5261d/` include `preservation.json`, the two browser matrices and interaction results in `after/`, and Lighthouse JSON reports. Firefox and WebKit engines were unavailable. Native Safari, physical devices, manual assistive technology, production hosting and live handoffs remain unverified.

### Local Lighthouse results

Lighthouse 13.9.1 tested Vite production previews in headless Chromium 156. The table uses the final mobile and desktop runs with other browser testing stopped. Each pair is mobile / desktop. All 12 audits returned 100 for Accessibility, 100 for Best Practices and 66 for SEO. The only failed SEO audit was crawlability due to the intentional review-only `noindex`.

| Route | Performance | LCP (s) | CLS | TBT (ms) |
| --- | --- | --- | --- | --- |
| Home | 97 / 100 | 1.744 / 0.333 | 0 / 0.00021 | 172 / 43 |
| Product | 87 / 100 | 1.579 / 0.356 | 0 / 0.00483 | 493 / 15 |
| Markets | 95 / 100 | 1.514 / 0.212 | 0 / 0.00037 | 255 / 30 |
| How It Works | 92 / 100 | 0.777 / 0.223 | 0 / 0.00206 | 362 / 37 |
| Pricing | 93 / 100 | 1.484 / 0.216 | 0.00360 / 0.00021 | 306 / 10 |
| Partnerships | 94 / 100 | 1.465 / 0.216 | 0.05383 / 0.00021 | 250 / 39 |

The earlier six-route Chrome run reported 100 Performance across all pages. The browser and load conditions differ. In fresh Phase 3 spot checks, mobile Performance was 96 on Markets, 96 on Partnerships and 95 on Pricing. Both profiles had matching CLS before and after on these routes. The largest mobile shift was in the existing collaboration section. In a separate 450ms delayed-font check, the Pricing heading retained its height at all 11 widths. The largest measured shift was 0.00140.

Mobile CPU timing varied. Product had 493ms TBT in the final suite. In a separate comparison with alternating build order, Phase 3 scored 97 twice (165 and 162ms TBT). Phase 4 scored 96 and 98 (208 and 137ms). The initial slowdown did not repeat consistently. Partnerships scored 95 before and 88 after in a further mobile comparison (231 and 425ms TBT). The slower trace included a 495ms task Lighthouse could not attribute and a longer shared script task. Confirm mobile performance on representative hardware before release. The available timings do not isolate a cause. See `lighthouse-final/`, `lighthouse-recheck/` and `lighthouse-results.json` in the local evidence folder.

## Phase 3 brand refinement against `448d13b`

Reviewed both SIPAT guides, the embedded homepage reference, Phase 2 QA and the original `6953603` site. The visual review covers all 13 requested areas. The local gallery at `output/playwright/phase3-448d13b/comparison.html` pairs the Phase 2 and Phase 3 sections at 390, 768 and 1440px and can display the original alongside them.

| Check | Result |
| --- | --- |
| Lint, build and regression | `npm run lint`, `npm run build` and all 60 existing Playwright tests passed on Node.js 22.24.0. Chromium 156 ran the configured suite. |
| Layout and interaction | Edge 159 passed 162 page and viewport checks from 320 to 3440px, including landscape and enlarged text. No checked layout overflowed or logged browser errors. Chromium verified the updated CTA destinations and focus on the Equities fragment. |
| Typography and contrast | The Pricing heading kept its height across all 11 widths with a simulated 450ms font delay. Measured layout shift reached 0.0012 or less in that probe. Sampled solid-background text reached at least 6.14:1. |
| Preservation | All 10 image files matched the Phase 2 bytes and production output. Rendered copy, link labels and destinations, IDs, metadata, image alt text and disabled action descriptions matched Phase 2. |

The Markets roadmap keeps its disclosure beside the asset grid on desktop and above it on narrower layouts. The Pricing hero uses the original left-aligned text composition with a font-stable measure. The footer retains its existing columns and shared gutters. Firefox, Safari, physical-device and manual screen-reader checks are pending.

## Phase 2 UI refinement against `edfe901`

Reviewed the December 2026 SIPAT Team Task Implementation Guide, the Product Familiarization Guide and its embedded homepage mockup, the repository documentation, the prior QA report for `6953603`, and the Phase 1 screenshots. The homepage keeps the mockup's layout sequence and the current approved artwork. The six-route scope in the current brief carries forward the navigation implemented after the original homepage-only guide. No newer approved subpage composition was located.

| Check | Result |
| --- | --- |
| Pricing hero | Pricing uses a text-only introduction in the feature branch, on `main`, and in the route history. The asset inventory contains no Pricing hero image. Centered the existing copy and CTA. A direct visit to `/pricing/#top` reproduces the reported lime outline through `:focus-visible`. A plain visit has no outline. |
| Footer and workflow alignment | At 1440px the header, workflow and footer each had 88px gutters before and after. The footer brand track changed from about 395px to 320px. The compact workflow now centers each stage around its icon. |
| Runtime and build | Node.js 22.24.0, npm 10.9.9, Vite 8.4.5. Lint and the six-entry production build passed. Gzipped output is 77.25 kB JavaScript and 6.86 kB CSS. |
| Regression suite | Playwright 1.64.1 with Chromium 156.0.8078.4 passed all 60 tests. The header availability test now checks visually hidden status and accessible descriptions. Two new Pricing regressions cover fragment focus, the visible access disclosure and stable heading height during a font swap. |
| Responsive review | Captured and inspected all six pages at 320, 375, 390, 768, 844 landscape, 1024, 1280, 1440, 1920, 2560 and 3440px. Supplemental Edge 159 checks covered 138 layouts including the 991/992px nav transition and 200% root text. Those checks found zero overflow or browser errors. |
| Accessibility | Checked keyboard focus, direct fragment visits, mobile first-tap navigation, reduced motion and accessible disabled labels. Sampled solid-background text reached at least 6.14:1. Photographic hero text was reviewed visually. Physical devices, Firefox, Safari and manual screen-reader testing remain pending. |
| Pricing font loading | With a simulated 450 ms font delay, the heading matched its final height at all 11 capture sizes. At 1440px the measured layout shift dropped from 0.107 to 0.004 after the fix. |
| Asset integrity | All 10 images matched the base commit and their production build copies byte for byte. |

Local evidence lives in `output/playwright/phase2-edfe901/`. Open `comparison.html` for 66 paired full-page captures and 13 additional interaction captures in the after gallery. Original Phase 1 artifacts remain in their separate folders.

Member System, subscription and inquiry destinations still await approval. The trailing-slash metadata and unknown-path behavior remain open routing items.

## UI refinement against `6953603`

The Windows verification used Node.js 22.24.0, npm 10.9.9 and Playwright Chromium 156.0.8078.4. Lint and the six-entry Vite production build passed. All 58 Playwright tests passed, including the 48 existing regressions. The 10 additional cases in `tests/e2e/navigation.spec.js` cover primary route emphasis, pending account descriptions, dropdown focus, text enlargement, responsive link alignment and first-tap navigation.

The local comparison gallery is `output/playwright/refined-6953603/comparison.html`. The after gallery is `output/playwright/refined-6953603/after/index.html`. It includes 42 full-page captures and 43 interaction and breakpoint captures. The six 844 × 390 landscape references came from the original build before rebuilding. They are stored separately from the 88 original screenshots in `output/playwright/baseline-6953603/`.

All 10 source images matched the original hashes and the production output. The six pages retained their copy, disclaimers, fragment IDs, link destinations and unavailable actions. The responsive review used Chromium emulation. Physical devices, other browser engines and manual screen-reader testing remain unverified for this revision.

## Open metadata issue on URLs without a trailing slash

On the local Vite production preview, direct visits to `/product`, `/markets`, `/how-it-works`, `/pricing` and `/partnerships` return the Home HTML with HTTP 200. React renders the requested view, but the document retains Home metadata. The published links use trailing slashes and load the corresponding page metadata.

Confirm the production host's behavior and agree on canonical redirects or entry point handling separately. This is distinct from DEF-03, where unknown paths display Home. Both routing decisions remain outside the visual refinement.

## Previous six-route refinement

| Check | Result |
| --- | --- |
| Baseline | `f4d28f2` matched `origin/main`. All 41 existing Playwright tests passed before editing. |
| Runtime | Node.js 22.24.0 and npm 10.9.9. `npm ci` installed the locked dependencies. The lockfile is unchanged. |
| Lint and build | `npm run lint` and `npm run build` passed. The six static HTML entries were present. The shared JavaScript entry is 249.60 kB (77.04 kB gzip), and CSS is 22.31 kB (5.42 kB gzip). |
| App entry points | `npm run dev` served the Vite app. `npm run preview` served the production build at `http://127.0.0.1:4192/`. |
| Chromium regression | All 48 Playwright tests passed. Coverage includes six routes, direct HTML loads and refreshes, menu and keyboard focus, legacy and market fragments, history, touch, reduced motion, enlarged text, image selection, and unavailable external actions. |

### Visual and accessibility checks

Chrome 159, Edge 159, Firefox 157 and Playwright WebKit 27.2 each checked all six routes at 28 viewport sizes. This includes the 18 requested widths from 320 to 3440 CSS pixels, plus short laptop heights, landscape phone and tablet sizes, and intermediate widths around the 991/992px menu switch. The matrix checked browser, console and HTTP errors as well as page and component overflow. Screenshots were reviewed for crop, spacing and legibility.

The keyboard regressions verify disclosure and menu dismissal, focus restoration when changing layout, and focus on the correct fragment after refresh and history navigation. The short landscape menu can scroll independently in reduced-motion mode. Browser automation checked visible focus, skip navigation and heading semantics. Playwright WebKit used explicit skip-link focus because its default Tab behavior skipped links. At actual 200% Chromium zoom, the viewport went from 1264 × 805 to 632 × 402 CSS pixels. All six routes fit at that zoom with their usual text and with a 200% root font size. Physical devices, native Safari and a manual screen-reader session remain pending.

Full-page Chromium screenshots of all six routes at 390, 768, 1024, 1440 and 3440px are in `output/playwright/refinement-before/` and `output/playwright/refinement-after/`. The five comparison sheets are `output/playwright/refinement-comparison-{390,768,1024,1440,3440}.jpg`. The sets contain 30 baseline and 30 revised captures. These review files stay local.

### Loading and search readiness

Home chooses one prioritized hero candidate per viewport and pixel density. Product preloads one responsive device image. The same image remains lazy-loaded on Home. The official wordmark dropped from 76,960 to 61,930 bytes with pixel-identical lossless encoding. The favicon and public metadata resolved on all six routes.

Lighthouse 13.9.1 ran against the local Chrome preview using mobile and desktop profiles. All 12 reports scored 100 for Performance, Accessibility and Best Practices, and 66 for SEO. The crawlability audit reflects the review-only `noindex, nofollow` directive. The separate Agentic Browsing category scored 50 with no `llms.txt` or ARD schema. The JSON reports are in `output/playwright/refinement-after/`.

| Route | Mobile LCP | Desktop LCP | Mobile CLS | Desktop CLS |
| --- | ---: | ---: | ---: | ---: |
| Home | 1.50 s | 0.32 s | 0.000 | 0.001 |
| Product | 1.43 s | 0.34 s | 0.001 | 0.006 |
| Markets | 0.75 s | 0.32 s | 0.000 | 0.000 |
| How It Works | 0.75 s | 0.20 s | 0.000 | 0.000 |
| Pricing | 0.75 s | 0.20 s | 0.004 | 0.030 |
| Partnerships | 0.75 s | 0.20 s | 0.001 | 0.000 |

These are local lab results. Confirm production hosting, public-use artwork, the social share image and external destinations before enabling indexing. See the [launch requirements](launch-requirements.md).

## Previous comprehensive refinement

| Check | Result |
| --- | --- |
| Baseline | `f07087c` was current with `origin/main` at the initial fetch. All 24 existing Playwright tests passed. |
| Runtime and dependencies | Node.js 22.24.0 and npm 10.9.9. A clean `npm ci --offline` used the exact repository lockfile, installed 147 packages and reported zero audit findings from the local cache. Playwright Chromium installation verification passed. |
| Lint and build | `npm run lint` and `npm run build` passed. Vite generated `dist/index.html` and five nested HTML entries. The final production JS was 245.45 kB (76.31 kB gzip). CSS was 21.42 kB (5.14 kB gzip). |
| Production preview | `npm run preview -- --port 4192 --strictPort` served the built site on `http://127.0.0.1:4192/`. |
| Chromium regression | All 41 tests passed via `npm run test:e2e`. The suite verifies art, favicon and logo, HTML entry responses and refreshes, deep links and focus, desktop and mobile menus, touch and enlarged text, and responsive layout for all pages. |

## Cross-browser and visual verification

Chrome 159.0.8154.113, Edge 159.0.4402.78, Firefox 157 and Playwright WebKit 27.2 each passed 23 viewport checks on every route. Tests inspected text and component overflow, checked the primary heading and monitored browser, console and HTTP errors. The width matrix included 320, 360, 375, 390, 414, 430, 640, 768, 820, 1024, 1180, 1280, 1366, 1440, 1536, 1920, 2560 and 3440 CSS pixels, plus 844 × 390 phone landscape, 1024 × 540 short-height, tablet landscape and the 991/992px navigation boundary. The supplemental matrix ran with reduced motion. The Chromium suite also checked mobile touch links and relevant focus behavior.

Real Chromium page zoom at 200% reduced the CSS viewport from 1264 × 805 to 632 × 402. All six routes reflowed without horizontal overflow and also passed with 200% root text enlargement at that zoom. Physical devices and native Safari were outside the test environment.

Captured 30 before and 30 after full-page screenshots covering all six routes at 390, 768, 1024, 1440 and 3440px. Evidence is in `output/playwright/comprehensive-before/` and `output/playwright/comprehensive-after/`. The desktop review sheet is `output/playwright/comprehensive-comparison.jpg`. Compared the 1024px homepage to the reference mockup and reviewed the other widths, including the new mobile crop and legibility of the scale-preserved device artwork. Rebalanced the Product and Partnerships grids after the first review. The original homepage section order and branding remain recognizable, with shorter hero proportions and the requested supplied imagery.

## Loading and search readiness

Fresh Chromium sessions at 390px selected one 420px hero request at 1× and one 840px request at 2×. The 1440px case selected one 1200px request. Product artwork loaded on both the homepage and Product route. The homepage defers it below the fold and Product prioritizes it as its main visual.

Lighthouse 13.9.1 ran against every route using local Chrome mobile and desktop profiles. The JSON reports are in `output/playwright/comprehensive-after/`. All six routes scored 100 for performance, accessibility and best practices on both profiles. All scored 66 for SEO because the review build retains `noindex, nofollow`. The homepage measured 1.5 s mobile and 0.4 s desktop LCP, with CLS of 0 and 0.001 respectively. Lab results reflect the local preview environment.

Confirm the final public imagery, social sharing image, Member System, subscription and business inquiry destinations and hosting setup before changing indexing. See [Launch requirements](launch-requirements.md).
