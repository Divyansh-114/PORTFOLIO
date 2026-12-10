# Deploy and maintain the portfolio

The [GitHub repository](https://github.com/Divyansh-114/PORTFOLIO) uses `main` for production. The Vercel project is `divyansh-saini-portfolio` in Divyansh's Projects.

## Build settings

| Setting | Value |
| --- | --- |
| Framework | Vite |
| Root directory | Repository root |
| Production branch | `main` |
| Node.js on Vercel | 24.x |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |

The build generates static HTML for the homepage, each project, the certifications page and the résumé page. Vercel serves these files with clean URLs and routes `/api/` to the functions in `api/`. The PDF and images are served from `public/`. [Vercel Node.js versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions) · [GitHub integration](https://vercel.com/docs/git/vercel-for-github)

## Publish an update

1. In `D:\portfolio`, edit the site or regenerate the résumé as described in [PROJECT_SETUP.md](PROJECT_SETUP.md).
2. Run `npm run lint` and `npm run build`. Review the files shown by `git status`.
3. Stage the files you changed, commit with a short message and run `git push origin main`.
4. Open the project's **Deployments** tab in Vercel. Confirm the new deployment shows your Git commit, reaches **Ready**, and is assigned to Production.
5. Open the production site and test any changed pages or downloads.

If Vercel asks for GitHub access, open the [Vercel GitHub App installation](https://github.com/apps/vercel) and grant it access to `Divyansh-114/PORTFOLIO`. In Vercel, check **Settings → Git** for the connected repository and **Settings → Environments → Production** for `main`.

## Environment variables

In Vercel, open the project and go to **Settings → Environment Variables**. Choose the environment that should receive each value, then redeploy to apply changes.

| Setting | Purpose |
| --- | --- |
| `VITE_SITE_URL` | Optional build-time override of the public origin in the profile configuration |
| `GITHUB_TOKEN` | Server-only token for the GitHub contribution calendar |
| `LEETCODE_PROVIDER_URL`, `LEETCODE_PROVIDER_TOKEN` | Permitted LeetCode data provider and optional server-only authentication |
| `RESEND_API_KEY`, `CONTACT_FROM` | Server-only email delivery and verified sender |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Server-only rate limiting required to enable the contact form |
| `CONTACT_ALLOWED_ORIGIN` | Optional contact submission origin override |

Use [the environment template](.env.example) for local development. Keep secrets in Vercel or an ignored `.env.local` file. The public GitHub account and repository metrics can work without a token. Provider errors leave the profile and direct email links available.

## Roll back a deployment

In Vercel, find a previous working production deployment and select **Instant Rollback** if available for the project. To make the same correction durable in Git, use `git revert <commit>` on `main`, test the result, then push the revert. Confirm the restored version at the public domain. [Vercel Instant Rollback](https://vercel.com/docs/deployments/instant-rollback)
