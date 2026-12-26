# Local running commands

Use the latest Node.js 22 LTS patch, at least 22.13.0 in the 22.x line, with npm and Git. The verified build used Node.js 22.24.0 and npm 10.9.9.

| Task | Command |
| --- | --- |
| Verify tools | `node --version`, `npm --version`, `git --version` |
| Check checkout | `git status`, `git remote -v`, `git branch --show-current` |
| Install locked dependencies | `npm ci` |
| Start development | `npm run dev` |
| Lint | `npm run lint` |
| Build static output | `npm run build` |
| Serve built output locally | `npm run preview` |
| Install the Playwright browser | `npx playwright install chromium` |
| Test the built site in Chromium | `npm run test:e2e` |

Run these commands from the root folder. Vite binds to `127.0.0.1` for development and preview. Development normally uses port 5173 and preview port 4173. Open the URL Vite prints. To require a specific available port, pass `-- --port 4192 --strictPort` to the npm script. Press Ctrl+C to stop a server before replacing its dependencies.

Run `npm run build` before browser tests. Playwright starts its own production preview on port 4173. Keep this port free during the test run. Test failure traces and screenshots go under the ignored `output/playwright/test-results/` directory. On Linux CI, install Chromium and its system dependencies with `npx playwright install --with-deps chromium`.

The regression suite visits Home and the five informational routes in the built preview. For manual review, start `npm run preview` and visit `/product/`, `/markets/#forex`, `/how-it-works/`, `/pricing/` and `/partnerships/` directly as well as `/`.

## Common issues

- If dependencies are missing or stale, check `node --version` and rerun `npm ci`. On Windows, stop the project’s Vite processes first if the native Rolldown binary is in use.
- If a port is in use, use the URL Vite prints or select an available port. If Vite reports an existing preview process for SIPAT, use that preview or stop it before starting a replacement.
- If preview shows old content, rerun `npm run build` and refresh the browser.
- If assets fail at a hosted subpath, verify the Vite base in the build command and inspect the deployed output.

## External destinations

Edit `src/config/site.js` after receiving approved URLs for Member System Sign In and Get Started, subscription plans, partnership inquiries, contact, support and applicable social profiles. Header layouts and footer use the same account configuration. Pending destinations are represented by `null`. The app displays required unavailable access CTAs as disabled labels and omits unconfigured footer links.
