# Review

The checks to run before a deployment. Fix anything broken first; anything left for later is written down.

## The code

- [ ] **Build:** `pnpm build` runs `astro check` and builds with no errors.
- [ ] **Data:** every Pokémon in every game loads, and has its artwork and sprite.
- [ ] **Docs:** the README and every file in `docs/` match the site.
- [ ] **Credits:** every source is in `RESOURCES.md`.

## The site

Run `pnpm preview`, which serves the built site. Stop the dev server before building, since a build breaks its fonts.

- [ ] **Pages:** every page loads with its fonts and images, and an unknown address returns a 404.
- [ ] **Matchups:** a match, no match, many matches, ties, and forms all show correctly. The logo reopens the last matchup, and the Team link reopens the team.
- [ ] **Bad input:** an unknown Pokémon, unusual characters, and a long search do not break a page.
- [ ] **Keyboard:** everything can be reached and used, with a visible focus.
- [ ] **Phone:** every page works on a narrow screen. Only the type chart scrolls sideways.
- [ ] **Headers:** `public/_headers` and `src/middleware.js` send the same ones.

## Deploy

- [ ] **Git:** everything is committed and pushed.
- [ ] **Live:** after `pnpm run deploy`, the live site loads, and the only console error is Cloudflare's bot detection script, which the security policy blocks. If the site is broken, `pnpm exec wrangler rollback` restores the version before it.
- [ ] **Profiles:** if the change is worth mentioning, every place in the portfolio's [update list](https://github.com/noahparknguyen/portfolio/blob/main/docs/UPDATING.md) is updated.
