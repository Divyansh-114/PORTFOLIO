# Updating and deploying the portfolio

All public copy and links are included in the build. Rebuild and redeploy after changing content or adding files. Local asset paths start at `/` and refer to files under `public/`.

## 1. Professional photograph

Save a WebP portrait as `public/images/profile.webp`. Set `profile.photo` in `src/data/profile.ts` to `/images/profile.webp`. A square, tightly cropped portrait around 600 × 600 pixels fits the hero. An empty path displays the DS monogram.

## 2. Résumé

Edit `documents/resume/content.json`. From the project folder, create a local Python environment and regenerate the PDF:

```powershell
python -m venv .venv-resume
.\.venv-resume\Scripts\python.exe -m pip install -r documents/resume/requirements.txt
.\.venv-resume\Scripts\python.exe documents/resume/generate_resume.py
.\.venv-resume\Scripts\python.exe documents/resume/verify_resume.py
```

The generator writes `public/resume/Divyansh_Saini_Resume.pdf`. Open the file after generating it and check that it still reads clearly at normal size. Commit the edited source and the generated PDF together. The hero, résumé page and command palette use the configured `profile.resume` path. Keep any private drafts under `.private/`, which is excluded from Git and Vercel uploads.

## 3. Projects

Add a `Project` entry in `src/data/projects.ts` with a unique URL-friendly `slug` and ID. The project appears in `/projects` and receives a case study at `/projects/<slug>`. Set `featured: true` to include it on the homepage. Set the applicable `filters`, then add the confirmed technical workflow and supported case study sections. The build generates the route directly from that entry.

## 4. GitHub repositories

Use a verified HTTPS GitHub repository URL for `githubUrl` and an HTTPS source notebook for `notebookUrl`. Edit `src/data/repositories.ts` to update the curated repository list. Its live metadata is enriched from the public GitHub repository results when available.

## 5. Demo and documentation links

Set `liveDemoUrl`, `videoDemoUrl`, or `documentationUrl` in the matching project entry. Blank strings keep links hidden. The PRICE-PILOT entry links to the live deployment at [price-pilot-2.vercel.app](https://price-pilot-2.vercel.app/).

## 6. Project screenshots and evaluation

Place optimized screenshots in `public/images/projects/<project-folder>/`. Set `thumbnail` to a local asset path and add `{ src, alt, caption, width, height }` entries to `screenshots`. If a thumbnail is blank, the card uses its abstract technical artwork.

Use `architecture` for a responsive diagram or `architectureFigure` for a verified diagram asset. Use `evaluationFigures` for actual results plots and `modelMetrics` with `{ label, value, sourceUrl }` for verified figures. Use `inferenceExamples` to pair a real input image with its prediction and optional confidence. Empty result collections keep those sections hidden.

## 7. Certificates

Put certificate images and PDFs under `public/certificates/`. Add verified details in `src/data/certifications.ts`, supplying a unique ID, title, organization and category. Use blank strings for missing issue or expiration dates, credential ID, links and files. Set `featured` for homepage listing. The gallery creates filters, previews and links from the data. For the internship PDF, set the `certificate` field in `src/data/experience.ts` to `/certificates/dcm-shriram-internship.pdf` after uploading it.

## 8. Achievements, education and skills

Edit `src/data/achievements.ts` to add awards or upload evidence. Suggested paths are `/certificates/hack2skill-top10.pdf`, `/certificates/sih-internal-selection.pdf` and `/certificates/college-tech-expo.pdf`. Update `src/data/education.ts` for academic details and `src/data/skills.ts` for the toolkit and current learning list. The homepage statistics read the current CGPA, problem count and selected award results from the content files.

## 9. Profile and social links

Update `src/data/profile.ts` for the name, description, location, contact email, public profile URLs and service usernames. The contact recipient uses `profile.email`. The favicon and social preview are branded assets in `public/`.

## 10. GitHub activity

Public account and repository metadata use GitHub’s REST API. Set the server-only `GITHUB_TOKEN` to enable GraphQL contributions and increase the REST rate limit. Use a token with minimal permissions for public data. The endpoint caches successful responses and serves a short-lived cached result during upstream outages when available. If the token is absent, the site can still display public REST metrics. [GitHub GraphQL user schema](https://docs.github.com/en/graphql/reference/objects#contributionscollection).

## 11. LeetCode activity

Use an HTTPS data provider you are permitted to access. Set `LEETCODE_PROVIDER_URL` to its endpoint and optionally set `LEETCODE_PROVIDER_TOKEN` for bearer authentication. The server appends `?username=DSaini_AlgoX` and expects JSON matching `src/lib/activity-schema.ts`. Required fields are `solved` and an ISO `updated` timestamp. Optional fields include `difficulty` (counts and optional totals), `contestRating`, `contestGlobalRank`, `activeDays` and `days` (daily counts and optional intensity). The calendar accepts up to 380 dated entries spanning at most 56 weeks. The portfolio shows the supplied 500+ DSA achievement when the provider is absent or unavailable.

## 12. Contact form

1. Create a sending-only `RESEND_API_KEY` and save it as a secret in the Vercel project's Production environment. Set `CONTACT_FROM` to an authorized sender. For this owner-only form, `onboarding@resend.dev` can send to the Gmail address used to sign up for Resend. A Resend-verified sending domain also works. The visitor's validated address is the reply-to.
2. Connect Upstash Redis to Production through Vercel Marketplace, or set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for an existing database. The app also accepts the Marketplace pair `KV_REST_API_URL` and `KV_REST_API_TOKEN`. Redis enforces four requests per hashed client address and 35 overall per hour. A hashed submission fingerprint keeps the same Resend idempotency key for repeat requests for 24 hours.
3. Set `CONTACT_ALLOWED_ORIGIN` only if you need to pin submissions to one origin. For ordinary Vercel deployments the endpoint checks the current deployment host.
4. Redeploy after saving the settings. Submit one labeled test through the site, then check Resend delivery status and the Gmail inbox. Confirm the visitor address in Reply-To.

The form appears when the server has a sender, a Resend key and a usable Redis configuration. The direct email option is available when the form is unavailable.

## 13. Deploy to Vercel

1. Push this folder to a repository you control and import it into Vercel as a Vite project.
2. Use Node.js 24 on Vercel, `npm ci` for repeatable installation, `npm run build` as the build command and `dist` as the output directory. `vercel.json` supplies the build and output settings, clean route URLs, and response headers.
3. Set the final HTTPS origin in `profile.siteUrl` or override it with `VITE_SITE_URL`. The build emits canonical URLs, absolute social image URLs and `sitemap.xml`. Configure any server secrets in the matching Preview or Production environment and redeploy. The form, token and provider settings are server-only.
4. Check direct requests to a case study, a missing route and `/api/contact`. After setting your final domain, check `/robots.txt` and `/sitemap.xml` on the deployed site.

## Remaining owner inputs

- Professional portrait and certificate or evidence files for the internship, Hack2skill, SIH internal selection, and College Tech Expo.
- Verified LinkedIn credential details and optional credential previews.
- Project screenshots and newly available repository, notebook, documentation, demo or video URLs.
- Verified model metrics, architecture diagrams, training and validation plots, confusion matrices and inference examples.
- GitHub token for the contribution calendar, optional permitted LeetCode provider, and Resend and Redis settings for contact delivery.
