# Launch requirements

## Static hosting

The production domain and hosting provider are pending confirmation. Use HTTPS and serve `dist/` at the approved home URL. Build with `npm ci` and `npm run build`. The default Vite base targets a site hosted at the domain root. For an approved subpath, pass `npm run build -- --base /confirmed-path/` and verify all generated asset links. Serve the applicable `robots.txt` at the host root.

## Pending approvals

| Item | Status |
| --- | --- |
| Production URL and host | Pending |
| Member System Sign In and Get Started | Official destinations pending |
| Subscription plans and partnership inquiries | Official destinations pending |
| Contact and support | Approved information and destinations pending |
| Social profiles | Configure only approved profiles if applicable |
| SIPAT logo and favicon | Transparent derivatives of the supplied artwork are integrated. Confirm final production brand clearance. |
| Hero and product visuals | Supplied hero photo and illustrative laptop-and-phone concept are integrated for review. Confirm public use and obtain approved operational screenshots when available. |
| Social share image | Approved file pending |
| Attribution and marketing copy | Confirm exact copyright language, product claims, market availability and subscription descriptions |
| Six informational routes | Built, tested and pushed to the repository. Production deployment and route checks on the approved host are pending. See the [public sitemap](architecture.md#public-sitemap). |

Use [Asset inventory](asset-inventory.md) to track replacements and approvals. Keep internal reference files outside the repo and build.

## Public release checks

- Run the [automated site checks](running-commands.md) and verify all six deployed routes, approved images, anchors and the Member System handoff.
- Confirm the final canonical URL and absolute social share image URL. Verify Open Graph and social metadata. Generate a sitemap if required for the chosen host.
- Remove review-only `noindex, nofollow` when the public release is approved. Verify the live page and host-root crawler instructions.
- Confirm the production build contains only cleared assets. Exercise keyboard navigation and run a screen-reader pass. Verify mobile layouts on physical devices and native Safari, then run the final browser and SEO checks on the host.
