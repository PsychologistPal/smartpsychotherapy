# Smart Psychotherapy Clinic: website (GitHub Pages)

Plain HTML/CSS. No build step.

## 1. Put it on GitHub (free)
1. Create a free account at github.com.
2. Click **+ → New repository**. Name it `smartpsychotherapy`, set it to **Public**, click **Create repository**.
3. On the new repo page click **uploading an existing file**. Drag in **everything inside this folder** (index.html, the about-us / contact / services / thank-you folders, styles.css, images, CNAME, etc.), then **Commit changes**.
   - Tip: on Mac, press Cmd+Shift+. in Finder to see the hidden `.nojekyll` file and include it too.
4. Go to **Settings → Pages**. Under "Build and deployment", Source = **Deploy from a branch**, Branch = **main** / **(root)**, then **Save**.
5. Under **Custom domain**, enter `www.smartpsychotherapy.ca` and click **Save**.

## 2. Point your Wix domain to GitHub
In Wix: **Domains → ⋯ next to smartpsychotherapy.ca → Manage DNS Records**

Delete the old Wix A record(s) and the `www → pointing.wixdns.net` CNAME, then add:

| Type  | Host | Value |
|-------|------|-------|
| A     | @    | 185.199.108.153 |
| A     | @    | 185.199.109.153 |
| A     | @    | 185.199.110.153 |
| A     | @    | 185.199.111.153 |
| CNAME | www  | YOUR-GITHUB-USERNAME.github.io |

(CNAME is just your username + `.github.io`, no repository name.)

Wait a few hours, then back in **Settings → Pages** tick **Enforce HTTPS**.

## 3. Turn on the contact form (one time)
The form sends to smartpsychotherapyclinic@gmail.com through FormSubmit (free, no account).
After the site is live, submit the form once yourself. FormSubmit emails that inbox a confirmation link; click it. After that every message arrives by email.

## Editing
Text lives in the HTML files. Colours are at the top of `styles.css`. To update, upload the changed file to the repo again.

## After launch
- Google Search Console: add the domain and submit `https://www.smartpsychotherapy.ca/sitemap.xml`.
- Keep the domain renewing in Wix even after you cancel the Wix website plan.
