# Resources

Every resource used in the development of this project.

## Design

- **[New Naturalist](https://en.wikipedia.org/wiki/New_Naturalist)** dust jackets by Clifford and Rosemary Ellis. Inspiration for the field guide theme: cream paper, flat colours, and a limited palette.
- **[Audubon Society Field Guide to North American Wildflowers](https://artsandculture.google.com/asset/audubon-society-field-guide-to-north-american-wild-flowers-eastern-region-cover-vignelli-massimo/sgHdawrILFbn-w)** cover by Massimo Vignelli. Inspiration for a plain, modern take on the field guide.
- **[70s Graphic Design: Disco, Punk, and the End of Modernism](https://madegooddesigns.com/70s-graphic-design/)** from Made Good Designs. 1970s soft serifs with bold coloured frames in rounded shapes. Inspiration for the frames on the header and footer.
- **[Groovy graphic design trends from the 1970s](https://www.linearity.io/blog/70s-design-trends/)** from Linearity. 1970s rainbow stripes. Inspiration for the header's two stripes.
- **[Show Your Stripes](https://www.cooperhewitt.org/2020/02/12/show-your-stripes/)** by Gregory Herringshaw at Cooper Hewitt. Kinetics, a 1970s supergraphic of bold stripes at wall scale by James Seeman Studios. Inspiration for the stripes that weave between sections on the credits page, and across the share image. The page also shows Quadrati, a mural of concentric squares by the same studio. Inspiration for the rings behind the Pokémon.
- **[Jolteon](https://pokemondb.net/pokedex/jolteon)** on Pokémon Database. Its "Type defenses" section is the inspiration for the defensive coverage.
- **[Type chart](https://pokemondb.net/type)** on Pokémon Database. Inspiration for the type chart: a grid with numbers on filled cells, and normal damage left blank.
- **[Type quiz](https://www.pikalytics.com/type-quiz)** on Pikalytics. Inspiration for the Types quiz: one attacking type against one Pokémon, with a streak.
- **[Who's That Pokémon?](https://bulbapedia.bulbagarden.net/wiki/Who%27s_That_Pok%C3%A9mon%3F)** from the Pokémon animated series, on Bulbapedia. Inspiration for the Types quiz: a Pokémon on a burst of colour, with a large "?" before the answer.
- **Pokémon Emerald** by Game Freak, published by Nintendo. Its battle messages, such as "It's super effective!", used in the Types quiz.
- **[The Higher Lower Game](https://www.higherlowergame.com/)**. Inspiration for the Stats quiz: two pictures side by side, and a hidden number that appears after a guess.
- **[Pokémon Higher or Lower](https://kami-media.blogspot.com/p/pokemon-higher-or-lower-game.html)** on Kami Media. Inspiration for the Stats quiz: choosing the Pokémon with the higher base stat total.
- **[Premier League form guide](https://www.sportsmole.co.uk/football/premier-league/form-guide.html)** on Sports Mole. Inspiration for the quiz's last five answers: a coloured mark for each result, oldest first.
- **Pokémon Red and Blue** by Game Freak, published by Nintendo. Professor Oak's warning about tall grass, quoted in the footer.

## Fonts

- **[Fraunces](https://github.com/undercasetype/Fraunces)** by Undercase Type, Phaedra Charles, and Flavia Zimbardi ([OFL](https://github.com/undercasetype/Fraunces/blob/master/OFL.txt)). The heading font, and the T in the favicon.
- **[Figtree](https://github.com/erikdkennedy/figtree)** by Erik Kennedy ([OFL](https://github.com/erikdkennedy/figtree/blob/master/OFL.txt)). The body font.

## Colour

- **[Understanding Success Criterion 1.4.3: Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)** from the W3C. The 4.5:1 contrast minimum that every text colour meets.
- **[oklch()](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/oklch)** on MDN. The colour format used for the palette.
- **[Pokémon type colours](https://gist.github.com/apaleslimghost/0d25ec801ca4fc43317bcff298af43c3)** by apaleslimghost. A common fan palette, adapted into the type badge colours.

## Images

- **Pokémon Emerald** intro scene by Game Freak, published by Nintendo. The landscape in the header. The original source of this high-resolution copy is unknown.

## Data

- **[PokéAPI](https://github.com/PokeAPI/pokeapi)** by Paul Hallett and the PokéAPI contributors ([BSD-3-Clause](https://github.com/PokeAPI/pokeapi/blob/master/LICENSE.md)). The source of every Pokémon's stats, types, and abilities. The data was downloaded in December 2026.
- **[PokéAPI sprites](https://github.com/PokeAPI/sprites)** by the PokéAPI contributors ([CC0](https://github.com/PokeAPI/sprites/blob/master/LICENCE.txt)). The source of the artwork and sprites. The images themselves are copyright The Pokémon Company.
- **[PokéAPI documentation](https://github.com/PokeAPI/pokeapi.co/blob/master/src/content/docs/v2/index.mdx)** by the PokéAPI contributors. The fair use policy and request rules the data script follows.
- **[Type chart](https://pokemondb.net/type)** on Pokémon Database. Its list of type chart changes, used to check the type chart for each game.

Pokémon and Pokémon character names are trademarks of Nintendo. This is a non-commercial fan project.

## Tools

- **[Astro](https://docs.astro.build/)**, in particular **[manual setup](https://docs.astro.build/en/install-and-setup/)**, **[on-demand rendering](https://docs.astro.build/en/guides/on-demand-rendering/)**, and **[fonts](https://docs.astro.build/en/guides/fonts/)**. The site framework.
- **[Tailwind CSS with Astro](https://tailwindcss.com/docs/installation/framework-guides/astro)**, **[theme variables](https://tailwindcss.com/docs/theme)**, **[custom styles](https://tailwindcss.com/docs/adding-custom-styles)**, and **[upgrade guide](https://tailwindcss.com/docs/upgrade-guide#buttons-use-the-default-cursor)**. The styling setup, the colour palette, the shared link and button styles, and the pointer cursor on buttons.
- **[Astro Cloudflare adapter](https://docs.astro.build/en/guides/integrations-guide/cloudflare/)** and **[Cloudflare Workers limits](https://developers.cloudflare.com/workers/platform/limits/)**. The deployment setup.
- **[Under-Engineered Responsive Tables](https://adrianroselli.com/2020/11/under-engineered-responsive-tables.html)** and **[Fixed Table Headers](https://adrianroselli.com/2020/01/fixed-table-headers.html)** by Adrian Roselli. The type chart's sideways scrolling, and its fixed column of attacking types.
- **[Building a media scroller component](https://web.dev/articles/building/a-media-scroller-component)** on web.dev. The type chart scrolling right to the edge of its frame.
- **[scrollbar-width](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scrollbar-width)** on MDN. Hiding the type chart's scrollbar only on touch screens.
- **[Subgrid](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Subgrid)** on MDN. Keeping the rows of the team page's two grids level.
- **[Container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries)** on MDN. Sizing the rings and artwork to their panel, instead of the screen.
- **[sharp](https://github.com/lovell/sharp)** by Lovell Fuller ([Apache-2.0](https://github.com/lovell/sharp/blob/main/LICENSE)). Converts the images to WebP, and renders the favicon's PNG and ICO files.
- **[How to Favicon in 2026](https://evilmartians.com/chronicles/how-to-favicon-in-2021-six-files-that-fit-most-needs)** by Andrey Sitnik at Evil Martians. The three favicon files and their link tags.
- **[fontTools](https://github.com/fonttools/fonttools)** by Just van Rossum and the fontTools contributors ([MIT](https://github.com/fonttools/fonttools/blob/main/LICENSE)). Turned Fraunces' T into the favicon's path.
- **[Icons](<https://learn.microsoft.com/en-us/previous-versions/ms997538(v=msdn.10)>)** by John Hornick at Microsoft, and **[Decoding Windows Vista Icons with WIC](https://learn.microsoft.com/en-us/archive/msdn-magazine/2008/june/windows-with-c-decoding-windows-vista-icons-with-wic)** by Kenny Kerr. The layout of the ICO file, and the PNG inside it.
- **[The Open Graph protocol](https://ogp.me/)** and **[Cards markup](https://web.archive.org/web/20260201012312/https://developer.x.com/en/docs/x-for-websites/cards/overview/markup)** from X, as saved by the Internet Archive. The share image tags.
- **[Adding a link at the top of each page that goes directly to the main content area](https://www.w3.org/WAI/WCAG22/Techniques/general/G1)** from the W3C. The "Skip to content" link.
- **[Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP)** on MDN, and **[Headers](https://developers.cloudflare.com/workers/static-assets/headers/)** from Cloudflare. The security headers.
- **[Qualify your outbound links to Google](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links)** from Google. Keeping crawlers off the random button with `robots.txt`.
- **[Optimize Cumulative Layout Shift](https://web.dev/articles/optimize-cls)** on web.dev. Loading the fonts without moving the page.
- **[Customizing your repository's social media preview](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/customizing-your-repositorys-social-media-preview)** from GitHub. The size of the GitHub preview.
