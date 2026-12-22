# Stack

The tools Tallgrass is built with, and why each was chosen.

## Astro

The site is built with [Astro](https://astro.build/). Each `.astro` component keeps its markup, styles, and any script in one file, so it is clear where code lives.

Every page is rendered on the server for each request, with `output: "server"` ([on-demand rendering](https://docs.astro.build/en/guides/on-demand-rendering/)). The header shows the visitor's team, so no page is the same for everyone. Most pages also depend on their URL, such as `/types?game=firered-leafgreen&pokemon=magneton`, and there are too many combinations to build ahead of time.

Addresses have no trailing slash. With [`trailingSlash: "never"`](https://docs.astro.build/en/reference/configuration-reference/#trailingslash), an address such as `/credits/` redirects to `/credits`.

The game selector and search boxes are plain HTML forms. Submitting one updates the URL, so comparisons can be shared without any client-side JavaScript.

A comparison's URL names the game and both Pokémon, such as `/?game=firered-leafgreen&a=electrode&b=jolteon`. The game may be left out for the latest data. A side with no Pokémon in the URL is empty. The stat menu is a row of links that add `stat`, such as `&stat=atk`. Without it, the rankings show Speed.

The search box is a plain search input. The server matches the name, and if several Pokémon match, the page lists them as links. A `<datalist>` adds suggestions in browsers that support it. Firefox for Android does not show them yet ([bug 1535985](https://bugzilla.mozilla.org/show_bug.cgi?id=1535985)), so the search must work without them.

The bare home page, `/`, redirects to the last matchup. Each time the server renders two Pokémon, it saves their URL in a cookie named `comparison` ([Astro cookies](https://docs.astro.build/en/guides/on-demand-rendering/#cookies)). Without the cookie, or if it holds anything else, `/` redirects to Jolteon and Magneton in FireRed and LeafGreen. The cookie has no expiry date, so the browser deletes it when it closes ([session cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie#expiresdate)). It holds nothing else, and nothing else uses it.

The team page works the same way, with a cookie named `team`. It is saved only when the team changes, not each time a team is opened. A change is named in the URL: `add`, `remove`, `clear`, `random`, or `save` for a new game. The server saves the result and redirects to the URL without the change, such as `/team?game=firered-leafgreen&team=jolteon_lapras`. The header reads the same cookie on every page to draw the team.

The quiz keeps each round in its URL, such as `/quiz?game=emerald&quiz=types&level=hard&attack=electric&defend=gyarados&streak=3&last=wccc`. On the Stats quiz, `stat` and `pokemon` replace `attack` and `defend`, such as `stat=spa&pokemon=elekid_girafarig_glalie_ninetales`. `last` holds the last five answers, oldest first, with `c` for correct and `w` for wrong. Each answer is a link that adds `answer`, such as `&answer=4` or `&answer=girafarig`, and the server works out whether it is correct. Without a question, or with one that is not valid, the server picks one and redirects to its URL. Only the Next link carries the new streak and answers, so refreshing a page never counts a round twice. The quiz uses no cookie.

The random button is a plain link that adds `random` to the page's URL, such as `/types?game=<game>&random`. The server picks two Pokémon, one, six, or a quiz question from that game, and redirects to the new URL. On the compare page, the link also carries the chosen stat. `public/robots.txt` asks crawlers not to open these links, since each visit leads somewhere new.

Links and forms that change one part of a page end in an anchor, such as `#side-a`, `#ranking`, or `#question`. The new page then opens at the part that changed. The game selector and the random button change the whole page, so it opens at the top. On the quiz, they open at `#menus` instead, the same as the quiz and level menus. The menus and the question are then both on screen.

## Tailwind CSS

Styles use [Tailwind CSS](https://tailwindcss.com/), set up with its [Vite plugin](https://tailwindcss.com/docs/installation/framework-guides/astro). Utility classes cover most styles. Colours, fonts, and other theme values are defined once in `src/styles/global.css`. So are the `link` and `button` styles, as [custom utilities](https://tailwindcss.com/docs/adding-custom-styles), since they repeat across pages.

Fonts are set up with [Astro's Fonts API](https://docs.astro.build/en/guides/fonts/) in `astro.config.mjs`. Astro downloads them at build time and serves them from the site, so pages make no requests to Google. `display: "optional"` keeps the layout still: if a font is not ready when the page first appears, that page keeps the fallback font ([layout shift](https://web.dev/articles/optimize-cls)).

## Cloudflare Workers

The site is deployed to [Cloudflare Workers](https://developers.cloudflare.com/workers/) at `tallgrass.noahpn.dev`, through the [Astro Cloudflare adapter](https://docs.astro.build/en/guides/integrations-guide/cloudflare/). Static files are served as Workers static assets. The pages run in the Worker. `wrangler.jsonc` sets the Worker's name, custom domain, and compatibility date.

Every page and file carries three security headers. They are set in two places, with the same values, since Cloudflare applies `public/_headers` [only to static files](https://developers.cloudflare.com/workers/static-assets/headers/). `src/middleware.js` adds them to the pages rendered in the Worker.

- `Content-Security-Policy` only allows files from the site itself. It allows inline styles, which set values worked out on the server: the width of each stat bar, the type colours behind each Pokémon, the header's landscape, and how far each sprite in the header is lowered to stand on the grass. No script may run inline, including the bot detection script that Cloudflare adds to pages.
- `Strict-Transport-Security` makes browsers use HTTPS for a year after each visit.
- `X-Content-Type-Options` stops browsers from guessing a file's type.

The other headers that the [HTTP Observatory](https://developer.mozilla.org/en-US/observatory) checks are left out:

- `Referrer-Policy` would repeat the [browser default](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Referrer-Policy), which only tells other sites the address of the site, not the page.
- Subresource Integrity checks scripts from other sites, and Tallgrass loads none.
- The `Cross-Origin-*` headers isolate a page from other sites. Only pages with private files or powerful browser features need them.

The adapter's two default bindings are turned off in `astro.config.mjs`, since Tallgrass uses neither:

- `session: false` turns off sessions, which would otherwise need a Cloudflare KV namespace.
- `imageService: "compile"` processes images at build time, instead of through the Cloudflare Images binding.

## Data

A Node script downloads the data and images from [PokéAPI](https://pokeapi.co/) ahead of time. It converts images to WebP with [sharp](https://sharp.pixelplumbing.com/), a dev dependency. See [DATA.md](DATA.md).

## Icons and share images

The favicon is drawn by hand in `public/icon.svg`. Its T is Fraunces Bold, converted to a path, since an SVG favicon cannot load fonts. `pnpm icons` renders `public/favicon.ico` and `public/apple-touch-icon.png` from it, with sharp. It is run by hand after the SVG changes.

The share image, `public/og.png`, and the GitHub preview, `.github/social-preview.png`, are built in HTML at `/share-images`, with the site's own CSS and fonts. Each is screenshotted at its exact size: 1200×630 for the share image, and 1280×640 for GitHub. The page only works in development. A built site returns a 404 for it. The GitHub preview is uploaded by hand, in the repository's settings under "Social preview".

## Tooling

- **Package manager:** [pnpm](https://pnpm.io/). Dependency build scripts are blocked in `pnpm-workspace.yaml`.
- **Node version:** set in `.node-version`.
- **Type checking:** `pnpm build` runs [`astro check`](https://docs.astro.build/en/guides/typescript/#type-checking) first, so a type error stops the build. It needs `@astrojs/check` and `typescript`, which are dev dependencies.
- **Deploying:** `pnpm run deploy` builds the site, then publishes it with [Wrangler](https://docs.astro.build/en/guides/deploy/cloudflare/). It needs `run`, since `pnpm deploy` is a built-in pnpm command.
