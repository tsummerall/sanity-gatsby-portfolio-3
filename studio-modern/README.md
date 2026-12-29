# Jennie's portfolio — modern Sanity Studio

This is a **separate Sanity Studio v7** for the existing project `n6i4f16f`,
dataset `production`. The original `studio/` and Gatsby `web/` remain untouched.

## Scope

- Preserves all four document types: `category`, `person`,
  `sampleProject`, `siteSettings`.
- Preserves all five object/Portable Text types, document and field names,
  references, image assets, and `orderRank` field.
- Retains the color input and two reorderable lists. The Gatsby gallery sorts
  by `orderRank`, so do not drop or rename that field.
- Uses Sanity's native singleton registration for the existing document
  ID `siteSettings`; no content migration or new settings document.
- Removes only the old Studio v2 dashboard, tutorial widgets, legacy
  Netlify buttons, and obsolete `__experimental_actions` config.
- Fixes a pre-existing project-preview error when `publishedAt` or a
  slug is missing.

## Test it without touching the published website

Use Node 24 (or Node >=22.21); install locally in this directory:

```sh
cd studio-modern
nvm use
npm install
npm run build
npm run dev
```

Log into Sanity using an account with access to project `n6i4f16f`.
The local URL is normally http://localhost:3333. If the browser blocks
Sanity authentication, allow that localhost origin in the project's CORS
origins at https://www.sanity.io/manage.

**This app targets the real production dataset.** Viewing and editing drafts
is fine for testing, but avoid publishing, deleting, resetting rank order, or
reordering documents until you're ready for those changes to affect the live
site. Create a content backup before making production edits:

```sh
npx sanity datasets export production jennie-production-backup.tar.gz
```

Verify: Settings opens the existing `siteSettings` singleton; all projects
and people render; images and colors render; draft editing works; category and
project rank values remain unchanged; and publishing a change produces the
expected Gatsby/Netlify update (only after you've made a backup).

## Deployment

Do **not** replace the current Netlify Studio site yet. After verifying the
local build, create a **separate test Netlify site** with
`studio-modern/` as its base directory, `npm run build` as its build
command, and `dist` as its publish directory. This folder's
`netlify.toml` configures an SPA fallback.

Add the test Studio origin to Sanity's CORS allowlist with credentials.
Once tested, you can switch the existing Studio site to the new build or
retain it as a separate editor URL. No Gatsby redeployment is required just
to deploy a new editing UI.

## Gatsby / GraphQL dependency — intentionally unchanged

The repo's root `build-web` script currently deploys a GraphQL schema via
the **old Studio** as part of the website build. Do not switch that pipeline
automatically: changing a shared GraphQL API can break the working Gatsby
frontend. In a separate phase, test `sanity graphql deploy --dry-run` from
this new Studio and compare the schema before replacing the root build
script. Confirm the existing Netlify build hook/webhook behavior separately;
this Studio does not reproduce obsolete dashboard-based manual deploy buttons.

This branch intentionally does not include a lockfile: dependency installation
could not be run in the authoring environment. Run `npm install` and commit
the generated `studio-modern/package-lock.json` after a clean local build,
before deploying.
