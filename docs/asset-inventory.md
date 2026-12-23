# Asset inventory

| Asset | Use | Source and status | Original → bundled format and dimensions |
| --- | --- | --- | --- |
| `src/assets/branding/sipat-logo.png` | Header, footer and illustrative device screens | Official wordmark extracted from the Product Familiarization Guide. The source remains intact outside the repository. The derived PNG removes the white matte and preserves the artwork’s proportions, interior color and letterforms. | Opaque PNG 1694 × 403 → transparent lossless PNG 848 × 202, 76,960 bytes |
| `public/favicon.png` | Browser tab | Eye symbol cropped from the same processed SIPAT artwork, proportionally fit into a transparent square. Replaces the temporary monogram. | Motif from processed wordmark → transparent PNG 64 × 64, 3,777 bytes |
| `hero-research-{420,660,1200,1536}.webp` | Preloaded responsive hero photo | Existing development photo, generated for the site in a prior pass. The approved standalone mockup photograph is still pending. All variants derive from the same original image. | PNG 1536 × 1024 → WebP 420 × 280, 660 × 440, 1200 × 800 and 1536 × 1024, about 11 to 77 kB |
| Desktop device illustration | Laptop in Product Showcase | CSS and HTML concept based on the homepage mockup’s arrangement. Phase 7 simplifies the display to a Forex research overview and four analysis categories. The separate guide dashboard remains a private reference. Approved desktop artwork is pending. | HTML/CSS, fluid screen near 1.55:1 |
| Mobile device illustration | Overlapping scanner phone | CSS and HTML concept showing example currency pairs. Approved matching mobile artwork is pending. | HTML/CSS, fluid frame near 0.53:1 |
| `src/components/ui/Icon.jsx` | Header, hero, markets, workflow, audience and subscriptions | Vector line equivalents based on the approved mockup’s icon concepts. Original standalone artwork remains pending. | Inline SVG, 24 × 24 viewBox |
| Social share image | Open Graph and social metadata | Approved image and production URL pending. | 1200 × 630 WebP proposed |
| `space-grotesk-latin.woff2` | Interface and editorial text | Google Fonts Latin variable subset. SIL Open Font License included. | WOFF2, 22,288 bytes |
| `ibm-plex-mono-latin.woff2` | Device preview’s technical labels | Google Fonts Latin medium subset. SIL Open Font License included. | WOFF2, 14,904 bytes |

The logo’s alpha includes clear counters and partial-coverage edges. The derivation used the source raster’s white matte and filled colors, with no generative reconstruction or color replacement in opaque source areas. The local proof at `output/playwright/sipat-logo-proof.png` shows the wordmark on Forest Black, Deep Green and Porcelain.

The build excludes the guide, raw homepage composite and dashboard reference. The device concepts are labeled as illustrative and omit prices, scores and charts. Phase 7 keeps the existing wordmark, favicon and four hero source files. Before replacing the development assets, verify image rights and inspect product captures for private information. Supply intrinsic image dimensions, retain eager priority for the principal hero, and lazy-load approved below-the-fold product imagery.
