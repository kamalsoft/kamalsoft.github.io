# IndexNow setup — kamalesh.dev

Approved by the owner 2026-12-25.

## What is in place

- `6e53c91b39d2644bddbedeab72c26643.txt` at the site root. It contains only the key. IndexNow requires the key file to be public, so this is not a secret.
- `.github/workflows/indexnow.yml`. On every push to `main` (and by manual run), it reads every `<loc>` in `sitemap.xml` and POSTs them to `https://api.indexnow.org/indexnow`. It fails the job if the response is not 200 or 202.
- The workflow uses only `curl` and `jq` (preinstalled on GitHub runners). No new dependencies.

## Checks

- The key file is served at `https://kamalesh.dev/6e53c91b39d2644bddbedeab72c26643.txt` (verify after deploy).
- The request body was dry-run locally: host, key, keyLocation and the one URL in `urlList` are correct.
- The first real submission happens when the workflow runs after merge. Check the Actions tab for `IndexNow HTTP 200` or `202`.

## Rotating the key

1. Generate a new key (`openssl rand -hex 16`).
2. Add the new `<key>.txt` file, and remove the old one.
3. Update `INDEXNOW_KEY` in `indexnow.yml`.

## Limits

- The workflow submits all sitemap URLs on every push, even unchanged ones. IndexNow accepts this, but it is not a change-only feed. Fine while the sitemap has one URL.
- It cannot confirm that Bing or Yandex indexed anything. Only the HTTP status confirms receipt.

## Rollback

Delete `.github/workflows/indexnow.yml` and the key file.
