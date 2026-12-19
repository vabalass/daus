# Setup: Vercel hosting and Keystatic Cloud editor

One-time steps for the developer. When you finish, the site is live on Vercel and
the owner (Audrius) can log in at `https://<domain>/keystatic` with his email
and edit content himself. Why Keystatic Cloud: `docs/adr/0001-keystatic-cloud-for-editor-login.md`.

You need: admin access to the GitHub repo `vabalass/daus`, and about 30 minutes.
All accounts (GitHub, Vercel, Keystatic Cloud) belong to the developer. The owner
only gets a Keystatic Cloud login.

Steps marked **(unverified)** could not be checked against documentation.
Check them with the real editor before handover.

## How it works

| | `npm run dev` (your machine) | Production build (Vercel) |
|---|---|---|
| Editor URL | http://127.0.0.1:4321/keystatic | https://&lt;domain&gt;/keystatic |
| Storage | `local`: saves write files in your working tree, you commit by hand | `cloud`: login through Keystatic Cloud, every save is a commit to GitHub |
| Login | none | Keystatic Cloud account (email + password) |

`keystatic.config.ts` picks the mode from `import.meta.env.PROD`, so no
environment variable chooses it. `astro build` / `astro preview` on your machine
are production builds too, so they use cloud mode.

The publish loop: the owner saves in the editor → Keystatic commits to `main` on
GitHub → Vercel sees the push and rebuilds → the site updates in about a minute.

## 1. Deploy to Vercel

1. Sign in at https://vercel.com with the GitHub account that owns the repo.
2. **Add New… → Project → Import** `vabalass/daus`. If it is not listed, click
   **Adjust GitHub App Permissions** and give Vercel access to that repository.
3. Settings on the import screen:
   - Framework Preset: **Astro** (detected automatically).
   - Root Directory: `./` (leave as is).
   - Build Command / Output Directory / Install Command: leave the defaults
     (`npm run build`; the Vercel adapter writes `.vercel/output` itself).
   - Environment Variables: **none**. Cloud mode does not use any. Don't add
     `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_SECRET` etc.: those are for
     Keystatic's GitHub mode, which we don't use.
4. Click **Deploy** and wait for it to finish.
5. **Settings → Build and Deployment → Node.js Version**: choose **22.x or newer**
   (`package.json` requires Node 22.23.4+). Redeploy if you changed it.
6. **Settings → Git → Production Branch**: must be `main`. Until the
   `astro-site` PR is merged, `main` has no site, so merge the PR first (or
   deploy `astro-site` as a preview to look at it).
7. Note the production domain (**Settings → Domains**). Live: `daus.lt`
   (registered at domenai.lt; DNS there: `A @ 216.198.79.1`,
   `CNAME www → …vercel-dns-017.com`; `www` redirects to the apex; keep the
   MX/SPF/DMARC mail records). `daus-gamma.vercel.app` still works.
   You need it in step 4. If you add a custom domain later, repeat step 4 for it.

## 2. Create the Keystatic Cloud project

1. Go to https://keystatic.cloud and sign up (GitHub login is easiest for you).
2. Create a **team** (e.g. `daus`). Access is per team: every member can edit
   every project in it. Free plan: up to 3 users per team (you + owner = 2).
3. In the team, click **Add project**.
4. When asked to connect GitHub, install the **Keystatic GitHub App**. Choose
   **Only select repositories** → `vabalass/daus`. This app makes the commits
   when the owner saves, so the owner needs no GitHub access.
5. Pick the repo `vabalass/daus`, name the project (e.g. `daus`), and create it.
6. Don't turn on Keystatic Cloud **Images**. Images stay in the repo so Astro can
   optimise them (ADR-0001).
7. The project page shows a config snippet like
   `cloud: { project: 'your-team/daus' }`. Copy the `your-team/daus` part.

## 3. Put the project id in the config

1. In `keystatic.config.ts`, replace the placeholder:

   ```ts
   const KEYSTATIC_CLOUD_PROJECT = 'TEAM/daus'; // ← paste your team/project here
   ```

2. Commit and push to `main`. Vercel deploys automatically.

## 4. Allow the production domain in Keystatic Cloud

Login redirects back to `https://<domain>/keystatic/cloud/oauth/callback`, so
Keystatic Cloud must know the domain.

1. In the Keystatic Cloud project **settings**, set the site / project URL to
   the production domain from step 1.7 (e.g. `https://daus.vercel.app`).
2. Vercel **preview** URLs (`daus-git-branch-….vercel.app`) will most likely not
   be able to log in **(unverified)**. Always edit on the production domain.

## 5. Check that editing works

1. Open `https://<domain>/keystatic` → **Log in with Keystatic Cloud** → log in.
2. The header shows **DAUS**. Open **Projektai**: the list shows the
   *Situacijos schema* column; an empty cell means the project has no site plan.
3. Make a small change (e.g. a Site settings phone number, then change it back),
   click **Save**.
4. On GitHub, check that a commit appeared on `main`. On Vercel, check that a
   new production deployment started and the change is live after it finishes.

If saving fails with a branch protection error: `main` must allow direct pushes
from the Keystatic app (GitHub → repo **Settings → Branches**). For a single
editor, leave `main` unprotected so "Save" means "publish".

## 6. Invite the owner

1. In Keystatic Cloud, open the **team** → members / settings → **Invite**, and
   enter the owner's email. **(unverified: exact menu names)**
2. The owner opens the invite email and creates a Keystatic Cloud account with
   **email + password**.
3. **(unverified — check with the real editor before handover)** that he can log
   in and save **without** a GitHub account. Commits go through the Keystatic
   GitHub App, so it should work, but this is not documented. Test it together:
   he logs in at `https://<domain>/keystatic`, edits one field, saves, and you
   confirm the commit on GitHub. If Keystatic insists on GitHub, stop and revisit
   ADR-0001 rather than giving him repo access ad hoc.
4. Give him the editor link: `https://<domain>/keystatic`.

## Notes for the owner (tell him at handover)

- Every save publishes: the site updates about a minute later.
- Upload reasonably sized JPEGs (about 3000 px on the long side, under 5 MB).
  Originals are stored in the repo; the site makes smaller versions itself.
- Don't change a project's *Puslapio adresas* after creating it (the field
  description says so too).
- The editor interface is in English; field names and hints are in Lithuanian.

## Later: custom domain

Add it in Vercel **Settings → Domains**, then repeat step 4 with the new domain.
