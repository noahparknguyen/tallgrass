# Features

The plan for what Tallgrass does, and what it leaves out.

## Goal

Tallgrass is a small set of tools for Pokémon playthroughs. The main one compares two Pokémon side by side. It shows the exact difference in every stat, so a player can choose between two Pokémon that fill the same role on their team.

## The compare page

The compare page is the home page, at `/`. There is no separate intro page, so visitors start on a comparison.

From top to bottom, the page has the game selector, the two Pokémon with their stats, and the stat rankings.

### Game selector

Chooses the game to compare in. The game decides which Pokémon are available and which stats, types, and abilities they have.

- The default is the latest data: every Pokémon and form, with current stats.
- Choosing a game shows only that game's Pokémon, with the values they had in that game. For example, Red and Blue shows the 151 Kanto Pokémon, with a single Special stat.
- The selector lists games rather than generations, since some differences are per game. Games released as a pair, such as Red and Blue, are one choice.
- Only mainline games are listed, including Let's Go, Legends: Arceus, and Legends: Z-A. Japan-only releases are grouped with their global release: Red and Green with Red and Blue.
- DLC is always included with its base game.
- A game shows every Pokémon usable in it, including through trades, transfers, and DLC. A Pokémon never appears in a game released before it.
- Regional forms and Mega Evolutions follow the same rule. For example, Mega Blastoise is absent from Red and Blue.
- Switching to a game that lacks a chosen Pokémon empties that side, and a note names it. If the game has only another form of it, such as Hisuian Growlithe, that form opens instead.

### Forms

When a chosen Pokémon has other forms, buttons below it switch between them. For example, choosing Blastoise shows a button for Mega Blastoise. Every form is also listed in the search box on its own.

A form is listed only if its stats, types, or abilities differ from every other listed form. Forms that differ only in looks, such as Pikachu's caps, are left out.

### Main view

The answer, as high on the page as possible. On a wide and tall screen, it fits without scrolling. Never more than two Pokémon: more adds clutter without helping the decision.

Each search box sits above its Pokémon.

- **Wide screen:** the stat comparison sits between the two Pokémon.
- **Tablet:** the Pokémon sit side by side, with the stat comparison below.
- **Phone:** the two sides stack, with the stat comparison below. Each card shows its artwork beside the name.

1. **Pokémon.** Each side shows the Pokémon's artwork, name, Pokédex number, types, and abilities. The artwork stands in front of rings in the colours of its types: the first type on the outside, and the second on the inside. The hidden ability is marked. Games without abilities leave them out. A link opens its matchups on the type chart page, in the same game. An empty side shows a blank card of the same size. If several Pokémon match a search, such as "char", they are listed inside the blank card.
2. **Base stat total.** The two totals in large type, such as 540 > 535, so the overall comparison comes first. The sign points to the higher total, in that Pokémon's colour, with the difference above it. On a wide screen, it sits between the two search boxes. Otherwise, it sits above the stat comparison.
3. **Stat comparison.** One row per base stat, with the label in the middle. Each Pokémon's bar grows from the middle toward its own side, in its own colour. Both sides share one scale, up to 255, the highest base stat. The higher value is bold. The difference sits under the label, with an arrow toward the higher value. Equal values show a muted =. The base stat total follows, with the same rules. Labels are short: HP, Atk, Def, SpA, SpD, and Spe, in Fraunces italic. Numbers are in Figtree with tabular figures, since Fraunces' digits vary in width.
4. **Speed.** A sentence below the stat comparison says which Pokémon is faster, and by how much, such as "Gyarados is faster than Lapras, by 21." Each name is in its Pokémon's colour. Equal Speed reads "Speed tie at 65."

### Last matchup

- The logo and the Compare link open the last matchup, with its game and stat.
- A first visit opens Jolteon and Magneton in FireRed and LeafGreen, so it shows a comparison, not empty boxes.
- Only a matchup with two Pokémon is remembered. It is forgotten when the browser closes.

### Random pair

- The random button shows a new random pair in the same game.
- A side is never filled at random otherwise.
- A random pair is kept in the URL like any other comparison, so it can be shared.

### Stat rankings

Below the main view, each Pokémon has a box that shows where one of its stats ranks in the chosen game.

- A menu above the boxes chooses the stat, for both Pokémon at once. The default is Speed, since it often decides who moves first. Games without the chosen stat show Speed instead.
- The chosen stat is kept in the URL, and when a Pokémon or the game changes.
- A line says what percentage of Pokémon have a lower value, rounded down. Ties do not count as lower.
- The list has ten Pokémon: the chosen one, highlighted, and the nine above it. If fewer than nine are above it, lower ones fill the rest.
- Pokémon with the same value share a rank. The chosen Pokémon is listed first among its ties.
- On a phone, the two boxes stack.

## The type chart page

The type chart is at `/types`. It shows every attacking type against every defending type, and the matchups of one chosen Pokémon.

- **Game selector.** The same one as on the compare page, since the chart changed between generations. Only the types in the chosen game are shown. The game and the chosen Pokémon are kept in the URL.
- **Defensive coverage.** The weaknesses, resistances, and immunities of one Pokémon, above the chart. A search box, the same as on the compare page, chooses it. Its card has the same artwork and rings. There is one row per multiplier, from 4× to 0×, with the multiplier in large type. Before a Pokémon is chosen, the card is blank and each row shows a dash. Abilities that change matchups, such as Levitate, are not counted, and a note says so.
- **Random.** The random button chooses a Pokémon in the same game.
- **Chart.** Attacking types run down the side, and defending types run across the top. Each cell shows 2, ½, or 0 on a filled colour. Normal damage is left blank, so the cells that matter stand out. A rounded frame surrounds the grid and the defending types. The attacking types sit outside it.
- **Phone.** The chart scrolls sideways, with the attacking types fixed on the left. The scrollbar is hidden on touch screens, where swiping replaces it. On wider screens, the whole chart fits.

## The team page

The team page is at `/team`. It holds a team of up to six Pokémon, for one game.

- **Game selector.** The same one as on the compare page. Pokémon that are not in the new game are left out, and a note in the next empty slot names them. Switching back brings them back, as long as the team has not changed.
- **Slots.** There are six. Each chosen Pokémon has a small card with its artwork, name, types, and stats, and a button to remove it. The same Pokémon can be added more than once.
- **Adding.** The next empty slot has a search box, so the team fills in order. If several Pokémon match, they are listed inside the slot.
- **Random.** The random button fills the six slots with different Pokémon in the same game. It replaces the saved team.
- **Clear team.** A link below the slots empties every slot and keeps the game. It is hidden when the team is empty.
- **Defensive coverage.** Below the slots, a grid shows how hard each attacking type hits the team. It has one row per type and one column per slot. Weaknesses are rust, and resistances are green. Normal damage is left blank, the same as on the type chart.
  - The last column counts the Pokémon that are weak to each type.
  - A line above the grid lists the types that more of the team is weak to than resists, as type badges. An immunity counts as resisting.
  - Abilities are not counted, and a note says so.
- **STAB coverage.** A second grid, the same shape, shows how hard the team's own types hit each type. STAB is the same-type attack bonus. Moves are not considered. For a Pokémon with two types, the better one counts. Here, green is a strong hit and rust is a weak one.
  - The last column counts the Pokémon that hit each type hard.
  - A line above the grid lists the types that nobody on the team hits hard, as type badges.
- **Layout of the grids.** They sit side by side on a wide screen, with their rows level, and stack on smaller screens.
- **Shareable.** The game and the team are kept in the URL.
- **Saved team.** The Team link opens the last team, with its game. It is forgotten when the browser closes, the same as the last matchup. A bookmark keeps a team for longer.
  - A team is saved when it changes: adding, removing, clearing, switching its game, or picking a random one.
  - Opening a shared link does not replace the saved team. Adding to a shared team, or removing from it, makes it the saved one.
- **Sizes.** The slots are in one row on a wide screen, three to a row on a tablet, and two to a row on a phone.

## The quiz page

The quiz is at `/quiz`. It holds two quizzes: Types and Stats. Types asks how much damage an attacking type does to a Pokémon. Stats asks which Pokémon has the highest stat.

Both quizzes share these:

- **Game selector.** The same one as on the compare page. The type chart, the Pokémon, and their stats come from the chosen game.
- **Menus.** One row of links chooses the quiz, and another chooses the level. They sit side by side on a wide screen, and stack on a phone.
- **Answering.** The correct answer turns green, and a wrong choice turns rust. The result starts with "Correct." or "Wrong."
- **Streak.** A large number counts correct answers, such as "4 in a row". It is green, or grey at 0. A wrong answer, a new game, quiz, or level, or the random button starts it over.
- **Last five answers.** A row of five balls beside the streak, oldest first. A correct answer is a green tick, and a wrong one is a rust cross. Whatever starts the streak over also clears the row, except a wrong answer.
- **Random.** The random button shows a new question in the same game, quiz, and level.
- **Shareable.** The game, the quiz, the level, the question, the streak, and the last five answers are kept in the URL.

### Types

- **Levels.** There are three.
  - **Easy:** a Pokémon with one type. The answers are 0×, ½×, 1×, and 2×. In some games, no Pokémon has only a certain type, such as Flying in Emerald, so that type never defends.
  - **Medium:** a Pokémon with two types. The answers add ¼× and 4×.
  - **Hard:** any Pokémon. Its types are hidden until the question is answered. The answers are the same as on Medium.
- **Scene.** The question names the attacking type on a badge in its colour. The Pokémon stands in front of rings in the attacking type's colour. Its name and types are in the top corner. A large "?" in the bottom corner turns into the multiplier.
- **Questions.** The multiplier is picked first, then a matchup that fits it, so each answer is equally likely. Otherwise, 1× would be the answer about half the time or more.
- **Result.** A message describes the hit in the games' own words, such as "It's super effective!" The games have no message for 1×, so it reads "It does normal damage."
- **Matchups.** After an answer, a link opens the Pokémon's matchups on the type chart page, in the same game.
- **Abilities.** They are not counted, and a note says so.

### Stats

- **Levels.** There are four. The lead is how far the winner can be above each of the others.

  | Level  | Pokémon | Compares        | Lead      |
  | ------ | ------- | --------------- | --------- |
  | Easy   | 2       | Base stat total | 40 to 120 |
  | Medium | 2       | One stat        | 5 to 25   |
  | Hard   | 4       | Base stat total | 30 to 120 |
  | Expert | 4       | One stat        | 5 to 20   |

- **Cards.** Each Pokémon is a card, with its artwork in front of rings in the colours of its types. The card itself is the answer. A "?" under each name turns into the number. Four cards sit in one row on a wide screen, and in two rows on a phone.
- **Questions.** The winner is picked first, then the others from those slightly below it. Two random Pokémon are often too far apart to be a question. The winner is never tied, and two forms of one Pokémon never appear together. The cards are in alphabetical order.
- **Result.** It names the winner and its lead over second place, such as "It's Umbreon, by 45."
- **Compare.** After an answer, a link opens the winner on the compare page, in the same game. It stands beside the wrong choice, or beside second place if the answer was correct.

## Site-wide

- **Top row.** Every tool has the same row at the top: the game selector, Go, and a random button.
- **Border colours.** Each colour has one meaning, so a new page follows the same rule.
  - Pokémon take turns: green first, then rust. A box about one Pokémon uses that Pokémon's colour, and so does its search box.
  - The game selector is green, and buttons are rust.
  - Grey is for a box that is not about one Pokémon, such as the stat comparison, the team's grids, and the type chart.
  - The empty team slots after the next one are pale.
- **Team banner.** The sprites of the saved team stand on the grass in the header, on every page. They fill up as the team does, and a click opens the team page. They are at double size, or at their own size on a phone, where they overlap.
- **Navigation.** Links to each page sit below the header, with the current page underlined. A "Skip to content" link appears when reached with the keyboard.
- **Shareable link.** The game, both Pokémon, and the ranked stat are kept in the URL, so a comparison can be shared, bookmarked, or refreshed.
- **Credits page.** Every source is credited, with a note that this is a non-commercial fan project.
- **Not found page.** An address that does not exist shows a heading and a link back to the compare page, with a 404 status.

## Data

A script downloads the data and images from [PokéAPI](https://pokeapi.co/) ahead of time, so pages never call PokéAPI. The format and the script's rules are in [DATA.md](DATA.md).

## Left out

These are left out to keep the site small. Each may be reconsidered later.

- Comparing more than two Pokémon.
- Movesets.
- Where to catch each Pokémon in each game.
- Evolution details.
- STAB coverage for one Pokémon on the type chart page. Each of its types is already a row in the chart.
- A second stat layout, with labels on the left and one bar per Pokémon. It repeats the stat comparison.
- A Pokédex, with every Pokémon in one table. The stat rankings on the compare page already sort Pokémon by each stat.
- A link on the compare page's cards that adds the Pokémon to the team.
