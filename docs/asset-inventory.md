# SIPAT asset inventory

| Asset | Source | Published variant and use | Approval status |
| --- | --- | --- | --- |
| `src/assets/branding/sipat-logo.webp` | Official wordmark from the Product Familiarization Guide, original retained privately | Lossless, transparent WebP, 848 × 202. Shared by the header and footer. 61,930 bytes, down from 76,960 bytes. Decoded RGBA pixels match the source. | Supplied brand artwork preserved. |
| `public/favicon.png` | Eye symbol from the supplied SIPAT wordmark | Transparent PNG, 64 × 64. Used on every route. | Existing brand derivative. |
| `hero-research-{660,1200,1672}.webp` | Supplied generated photograph, “Confident professional checking phone by window.png” (1672 × 941) | 660 × 371, 1200 × 675 and 1672 × 941 WebP. Desktop and tablet hero candidates, 18–63 kB. | Supplied for this refinement. Final public-use approval remains pending. |
| `hero-research-mobile-{420,840}.webp` | Right-side crop of the same supplied photograph | 420 × 374 and 840 × 749 WebP. Keeps the subject’s face, hands and phone in view on mobile, 17–44 kB. | Same review status as the hero. |
| `product-showcase-{640,1000,1672}.webp` | Supplied generated concept, “Premium market research across two screens.png” (1672 × 941) | 640 × 360, 1000 × 563 and 1672 × 941 WebP, 24–95 kB. Uncropped laptop-and-phone artwork for narrow Home layouts and the Product page. | Illustrative marketing concept. Approved operational screenshots remain pending. |
| `product-scene-{1120,1600,2042}.webp` | ImageGen extension of the supplied laptop-and-phone artwork | 1120 × 422, 1600 × 603 and 2042 × 770 WebP, 27–63 kB. Full-width background for the desktop Home showcase. HTML copy overlays the dark left side. | Illustrative marketing concept. |
| `src/components/ui/Icon.jsx` | Vector line equivalents based on the homepage mockup | Inline SVG, 24 × 24 viewBox. Navigation, sections and informational pages. | Existing icon set preserved. |
| `space-grotesk-latin.woff2` | Google Fonts Latin variable subset | WOFF2, 22,288 bytes. Interface and editorial text. | SIL Open Font License included. |
| `ibm-plex-mono-latin.woff2` | Google Fonts Latin medium subset | WOFF2, 14,904 bytes. Secondary SIPAT brand typeface. The current public pages use Space Grotesk for text. | SIL Open Font License included. |
| Social share image | Pending approved public asset | Proposed 1200 × 630 WebP. | Pending approval and production URL. |

The original PNGs, internal guides and reference mockups stay outside the repository. The expanded device artwork identifies sample data on both screens and describes the illustrative research view in alt text. Home lazy-loads the device image. Product preloads its responsive candidate, and Home uses separate media-specific preloads for the hero. The image dimensions and responsive layout reserve space before the files load.
