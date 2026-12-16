# Review

The checks to run before a deployment.

A large deployment adds or changes a page, and needs all four stages. A small one needs stages 2 and 4.

List the findings before fixing any of them, in this order:

1. **Broken:** something does not work, is inaccessible, or is unsafe.
2. **Weak:** it works, but could fail or confuse someone.
3. **Polish:** everything else.

Fix every finding before deploying, polish included. One that cannot be fixed is written down with the reason.

## 1. Read the code and docs

- [ ] **Code:** no logic errors, and no input left unhandled.
- [ ] **Clean-up:** no unused code, repeated code, or unneeded comments. Formatting is each tool's default.
- [ ] **Consistency:** the same thing has the same name, markup, spacing, and colour on every page.
- [ ] **Docs:** the README and every file in `docs/` match the site.
- [ ] **Writing:** Canadian spelling, plain copy, and no short last lines.
- [ ] **Credits:** every source is in `RESOURCES.md`.
- [ ] **Private information:** no secrets or personal details in the files, or in the commits to be pushed.

## 2. Run the automated checks

- [ ] **Types:** `pnpm astro check` reports nothing.
- [ ] **Dependencies:** `pnpm audit` reports nothing that the site uses. The `css-what` warnings come from `svgo`, which Astro only runs when SVG optimization is turned on. Tallgrass does not turn it on.
- [ ] **HTML:** every built page passes the [Nu HTML Checker](https://validator.w3.org/nu/). Pages from the dev server include local file paths.
- [ ] **Links:** every link and anchor leads somewhere, including those in `RESOURCES.md`.
- [ ] **Data:** every Pokémon in every game loads, and has its artwork and sprite.

## 3. Use the site

- [ ] **Sizes:** every page works at 320, 375, 768, 1024, 1280, and 1920 pixels wide, with the longest names. Only the type chart scrolls sideways.
- [ ] **Layout shift:** nothing moves as a page loads.
- [ ] **States:** first visit, blank side, no match, one match, many matches, ties, forms, and games without abilities.
- [ ] **Bad input:** unknown games, stats, and Pokémon, unusual characters, a long search without spaces, and an edited cookie.
- [ ] **Keyboard:** a skip link leads past the header, and everything can be reached and used, in a sensible order, with a visible focus.
- [ ] **Screen readers:** headings, landmarks, labels, and link names make sense on their own.
- [ ] **Vision:** contrast, 400% zoom, and forced colours.
- [ ] **Touch:** targets are [at least 24 by 24 pixels](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), or spaced apart.
- [ ] **Browsers:** Firefox, Edge, and a phone.

The W3C's [easy checks](https://www.w3.org/WAI/test-evaluate/easy-checks/) explain the accessibility checks.

## 4. Deploy

Test the built site, with `pnpm build` and `pnpm preview`. Stop the dev server first, since a build breaks its fonts.

- [ ] **Pages:** every page loads, with its fonts and images.
- [ ] **Not found:** an unknown address and `/share-images` return a 404.
- [ ] **Last matchup and team:** the logo reopens the matchup, and the Team link reopens the team.
- [ ] **Headers:** `public/_headers` and `src/middleware.js` send the same ones, and the browser console shows no errors.
- [ ] **Speed:** page sizes and response times have not jumped.
- [ ] **Sharing:** each page has the right title, description, canonical link, and share image.
- [ ] **Git:** everything is committed and pushed.

Then run `pnpm run deploy`, and check the live site:

- [ ] **Pages:** the same checks as above, on the live address.
- [ ] **Headers:** the [HTTP Observatory](https://developer.mozilla.org/en-US/observatory) grades the site A+.
- [ ] **Console:** the only error is Cloudflare's bot detection script, which the security policy blocks.
- [ ] **Profiles:** if the change is worth mentioning, every place in the portfolio's [update list](https://github.com/noahparknguyen/portfolio/blob/main/docs/UPDATING.md) is updated.

If the live site is broken, `pnpm exec wrangler rollback` restores the version before it ([rollbacks](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)).
