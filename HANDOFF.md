# PUAH website: pick up here

Written 2026-12-12 before moving to a new computer. Live site: https://www.puahfertility.org
(Vercel, deploys automatically on push to `main` of yonah-prog/puah-website-rebuild).

## Set up the new computer
```bash
git clone https://github.com/yonah-prog/puah-website-rebuild.git
cd puah-website-rebuild
node scripts/build.mjs && node scripts/serve.mjs 8765   # local preview at http://localhost:8765
```
- `index.html` is the single source; `scripts/build.mjs` writes one page per route into `public/` (git-ignored).
- Vercel: `npm i -g vercel && vercel login && vercel link` (recreates `.env.local`). The SendGrid key and form
  inboxes live in Vercel's project env vars, not in this repo.
- Claude memory: copy `docs/claude-memory/*.md` into
  `~/.claude/projects/<this-folder's-path-with-dashes>/memory/`.

## Live right now (temporary campaign)
- Popup with the Spin for a Miracle banner (`img/spin-for-a-miracle.jpg`) linking to https://www.rayze.it/spinforamiracle. It has no end date
  (the Dec 13 auto-stop was removed on 2026-12-13). Code: block marked `CHANUKAH 2026 CAMPAIGN POPUP`
  near the end of `index.html`.
- All 5 Donate links point to https://www.rayze.it/spinforamiracle.

## To do
1. **When the campaign ends: switch the Donate links back.** Replace every
   `https://www.rayze.it/spinforamiracle` in `index.html` with
   `https://americanfriendsofpuah.networkforgood.com/projects/31029-tough-questions-real-answers`,
   delete the popup block (and optionally `img/spin-for-a-miracle.jpg`), then commit and push.
2. Still waiting on PUAH (see `REVIEW-ROUND-4.md`): Elimor Ryzman's bio and photo;
   whether `img/photos/denise-h.jpg` is Denise Hirsch; Brian Levine's Drive photos.
3. `images/` (20 MB of original photos, already converted into `img/`) is not in git; it is only on
   the old Mac. Copy it over if you want the originals.
