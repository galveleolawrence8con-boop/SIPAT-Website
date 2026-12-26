# SIPAT Corporate Website

The corporate website for SIPAT, a financial market intelligence product of APTIVARA Technologies, includes the homepage plus standalone Product, Markets, How It Works, Pricing and Partnerships pages. The site links to the separate SIPAT Member System once the approved Sign In and Get Started destinations are configured.

Use the latest Node.js 22 LTS patch, at least 22.13.0 within the 22.x line, and npm. Check both are available.

```sh
node --version
npm --version
```

For a fresh checkout, run these commands from the parent folder. If the repository is already downloaded, open that folder directly.

```sh
git clone https://github.com/galveleolawrence8con-boop/SIPAT-Website.git
cd SIPAT-Website
```

Install the locked dependencies on a fresh checkout or after the lockfile changes, then start the site.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite, normally http://127.0.0.1:5173. Press Ctrl+C in the same terminal to stop the server. For everyday development, run `npm run dev` from the project folder.

The corporate website is a static React frontend. Configure approved external destinations before public release. See [Local running commands](docs/running-commands.md) for setup and troubleshooting.

Validate the source and build the website.

```sh
npm run lint
npm run build
```

Preview the production build locally.

```sh
npm run preview
```

Vite writes the production site to `dist/`. See [Launch requirements](docs/launch-requirements.md) for static hosting, approved URLs and assets, and release verification. The [QA checklist](docs/qa-checklist.md) records the browser tests and local screenshot locations.

To run the browser regression suite after building the site:

```sh
npx playwright install chromium
npm run test:e2e
```

The suite checks all six static routes, navigation and focus, responsive images, and overflow from small phones to ultrawide screens.
