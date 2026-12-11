# Portfolio testing report

Tested locally on 10 December 2026. The production preview used the generated Vite build and Chrome 158.

## TypeScript, lint and production build

- `npm run typecheck` passed.
- `npm run lint` passed without errors or warnings.
- `npm run build` passed and generated 12 HTML pages, including seven project case studies and the custom 404. TypeScript runs again as part of the build.

## Browser routes and responsiveness

Verified 360, 390, 768, 1024, 1440 and 1920 CSS pixels with no horizontal overflow on the homepage. Checked the desktop and mobile header, homepage section links, project filters, direct project loads, browser history, certification fallback, and light theme persistence. All 11 public pages returned HTTP 200 in the local production preview. An unknown page returned the portfolio's 404 with HTTP 404.

For the résumé release, Chrome downloaded the expected PDF from the hero and Ctrl+K command palette. The résumé page exposed the same file in its embedded preview, download and open-in-new-tab controls. The PDF verifier checked one A4 page, selectable text in section order, and the expected hyperlink targets.

## Automated accessibility

Axe reported zero violations across the WCAG 2.0, 2.1 and 2.2 A/AA rules used in the check. Tested views included both homepage themes, mobile home, the command palette, project list, a case study, résumé, certifications, and activity charts with fixture data. Keyboard checks passed for the skip link, Ctrl+K, project selection with Enter, Escape and focus return, and mobile section navigation. No unexpected JavaScript exceptions or console warnings appeared in the interaction checks. The design respects the system reduced-motion preference.

## Lighthouse

Measured on the homepage from the local production preview using Lighthouse's mobile simulation and desktop settings.

| Profile | Performance | Accessibility | Best practices | SEO | LCP | Total blocking time | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile | 79 | 100 | 100 | 100 | 0.9 s | 930 ms | 0.009 |
| Desktop | 94 | 100 | 100 | 100 | 0.3 s | 200 ms | 0.001 |

The simulated mobile performance score remained below the target of 90. Total blocking time was the limiting metric. The final build defers chart and validation code and uses browser rendering containment for offscreen sections.

## Serverless handlers

The first Vercel deploy exposed a Node.js import error that Vite's local preview had resolved at build time. The serverless imports now match the emitted JavaScript filenames. A separate Node ESM smoke test executed all three compiled entry points before redeployment.

- GitHub REST returned HTTP 200 with real public profile and repository data and the expected cache headers. The contribution calendar path passed against a simulated GraphQL response. Real GraphQL verification requires a GitHub token.
- LeetCode fallback and validated-provider response paths passed. Chart rendering used fixture data. Live counts require a permitted provider.
- Contact endpoint checks covered the unavailable state, origin and content-type checks, invalid input, the honeypot, rate limiting, provider errors, and a confirmed provider response. Contact form browser checks used simulated responses. Live email delivery requires Resend and Upstash Redis settings.

## Link and asset checks

- The supplied GitHub profile and project repository links resolved, including the plant disease notebook and the additional repository cards.
- The original PRICE-PILOT deployment returned HTTP 404 at launch. The case study now uses the [current PRICE-PILOT guest demo](https://price-pilot-2.vercel.app/).
- LinkedIn and LeetCode restricted direct automated verification. The site uses the exact profile URLs supplied in the brief.
- The favicon, sharing image, résumé and robots.txt returned HTTP 200. The personal photograph and evidence files are pending owner upload.

## Deployment verification

The local production preview verified the generated pages, API paths, and custom 404. A test-origin build verified the 11 sitemap entries, robots.txt sitemap reference, project canonical URL and JSON-LD, and absolute social-image metadata. External email delivery and authenticated coding statistics require their own service settings.

## PRICE-PILOT case study update

On 11 December 2026, the live guest deployment rendered the dashboard and historical market charts. The sample Creta valuation showed ₹9,30,180, individual Tree SHAP contributions, and an available PDF download. The case study uses screenshots captured directly from those public pages.

After Supabase PostgreSQL went live, a production browser test created a test account, saved a Creta valuation, cleared the session, and signed in again. The saved vehicle and estimate were still visible. A separate check confirmed that the same valuation was available to guests. The case study diagram shows Vercel as the serving platform and Supabase PostgreSQL as the production database.

Lint, TypeScript, and the production build passed. Browser checks verified all seven project case-study routes, the Live Demo link from the homepage, project list, and case study, and all three full-size screenshots. The updated case study fit viewports of 390, 768, and 1440 CSS pixels. The public demo responded successfully, and the GitHub API confirmed that each linked repository or file was public and available.
