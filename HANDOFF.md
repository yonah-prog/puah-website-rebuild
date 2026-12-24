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

## Campaign popup (running since 2026-12-24)
- End-of-year popup ("Keep the miracle going", `img/keep-the-miracle-going-v2.jpg`) links to https://causematch.com/EOY26.
  It has no end date: delete the END OF YEAR 2026 block at the bottom of `index.html` to stop it.
- Since 2026-12-24 every Donate link on the site also points to https://causematch.com/EOY26.
  When the campaign ends, replace `https://causematch.com/EOY26` in `index.html` with the normal donation page,
  https://americanfriendsofpuah.networkforgood.com/projects/31029-tough-questions-real-answers, and delete the popup block.

## To do
1. Still waiting on PUAH (see `REVIEW-ROUND-4.md`): Elimor Ryzman's bio; Brian Levine's Drive photos.
   Staff headshots (8, from the "PUAH Staff Website Photos" Drive folder, Dec 22) are in `img/staff/`.
   `img/photos/denise-h.jpg` is Denise Hirsch (matches her staff headshot).
   Still no photo: Lisa Friedman, Ahuva Goldstein, Aryeh Noyek, Shulamis Mayerfeld.
2. `images/` (20 MB of original photos, already converted into `img/`) is not in git; it is only on
   the old Mac. Copy it over if you want the originals.
