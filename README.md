# Sweetblog Media — Netlify website

A responsive editorial news website built with Eleventy and Decap CMS.

## What's included
- Responsive homepage and editorial category pages
- Individual article pages generated from Markdown
- Search index and client-side search
- Sweetblog logo asset at `images/sweetblog-logo.png`
- Netlify Forms newsletter capture
- Decap CMS at `/admin/` for publishing articles
- Netlify build configuration

## Deploy to Netlify
1. Extract this ZIP.
2. Upload the project to a new GitHub repository (the Netlify Git-connected workflow needs a repository).
3. In Netlify, choose **Add new site → Import an existing project** and select that repository.
4. Build command: `npm run build`; publish directory: `_site`. `netlify.toml` already contains these settings.
5. Deploy the site.

## Enable the publishing dashboard
The CMS at `/admin/` uses Decap CMS with Netlify Identity and Git Gateway. After deploying:
1. Open your Netlify site dashboard.
2. Go to **Integrations / Identity** (or **Identity** if shown in your dashboard) and enable Netlify Identity if it is available for your site.
3. Configure registration to **Invite only** and invite your own email address.
4. Enable **Git Gateway** for the site's connected Git repository.
5. In Identity settings, confirm the site URL and invite yourself.
6. Accept the invitation email and set a password.
7. Visit `https://YOUR-SITE.netlify.app/admin/` and log in.
8. Create a new article, fill in the fields, upload a featured image and publish.

Netlify's dashboard labels and availability can change. If Identity or Git Gateway is not available in your account, the CMS login will require an alternative Git-based authentication setup before it can publish.

## Important publishing note
Articles are stored as Markdown files in `src/posts/`. Each successful CMS publish commits the content to your connected Git repository. Netlify then rebuilds the site and the new story appears on the website. This is a static publishing workflow; it does not require editing source code for each article.

## Before public launch
- Replace the sample demonstration article or delete it.
- Replace the placeholder contact email and social links.
- Review and adopt the editorial policy.
- Confirm the category and author list.
- Test the CMS login and a full article publication.
- Set your real custom domain and update `src/_data/site.json`.
- Add your own analytics service if desired.

## Local preview
Requires Node.js 20 or later:
```bash
npm install
npm run start
```
