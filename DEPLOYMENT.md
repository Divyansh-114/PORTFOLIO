# Deploy and maintain the portfolio

The [GitHub repository](https://github.com/Divyansh-114/PORTFOLIO) uses `main`. The Vercel project is `divyansh-saini-portfolio` in Divyansh's Projects.

[Production website](https://divyansh-saini-portfolio.vercel.app/) · [Vercel dashboard](https://vercel.com/divyansh-s-projects17/divyansh-saini-portfolio)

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

## Connect automatic deployments

The first release was published with the Vercel CLI. To activate automatic deployments, open the [Vercel GitHub App installation](https://github.com/apps/vercel), select Divyansh's GitHub account, and grant access to `Divyansh-114/PORTFOLIO`. In Vercel, open **Settings → Git**, connect the repository, and set the production branch to `main`.

Until the connection is active, publish a reviewed commit from the linked folder using `vercel deploy --prod --scope divyansh-s-projects17`.

## Publish an update

1. In `D:\portfolio`, edit the site or regenerate the résumé as described in [PROJECT_SETUP.md](PROJECT_SETUP.md).
2. Run `npm run lint` and `npm run build`. Review the files shown by `git status`.
3. Stage the files you changed, commit with a short message and run `git push origin main`.
4. Open the project's **Deployments** tab in Vercel. Confirm the new deployment shows your Git commit, reaches **Ready**, and is assigned to Production.
5. Open the production site and test any changed pages or downloads.

## Environment variables

In Vercel, open the project and go to **Settings → Environment Variables**. Choose the environment that should receive each value, then redeploy to apply changes.

| Setting | Purpose |
| --- | --- |
| `VITE_SITE_URL` | Optional build-time override of the public origin in the profile configuration |
| `GITHUB_TOKEN` | Server-only token for the GitHub contribution calendar |
| `LEETCODE_PROVIDER_URL`, `LEETCODE_PROVIDER_TOKEN` | Permitted LeetCode data provider and optional server-only authentication |
| `RESEND_API_KEY`, `CONTACT_FROM` | Server-only email delivery and verified sender |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Server-only contact rate limiting and retry protection. The Vercel Marketplace pair `KV_REST_API_URL`, `KV_REST_API_TOKEN` also works. |
| `CONTACT_ALLOWED_ORIGIN` | Optional contact submission origin override |

Use [the environment template](.env.example) for local development. Keep secrets in Vercel or an ignored `.env.local` file. The public GitHub account and repository metrics can work without a token. Provider errors leave the profile and direct email links available.

## Roll back a deployment

In Vercel, find a previous working production deployment and select **Instant Rollback** if available for the project. To make the same correction durable in Git, use `git revert <commit>` on `main`, test the result, then push the revert. Confirm the restored version at the public domain. [Vercel Instant Rollback](https://vercel.com/docs/deployments/instant-rollback)
