# Game 3, stone men vs the League of Chickens: feedback loop 1

Reviewed 28 November 2026 by the five seats in [red-team.md](red-team.md).
They reviewed the idea in [game-3.md](game-3.md) as first written, alongside
the generated plan. Each seat reviewed alone and none saw the others' notes.

Nothing is built, so this is feedback on words. It is feedback on the first
draft. [game-3.md](game-3.md) has since been rewritten as a second draft that
takes in the settled points below and adds mid-fight Empower, so some of what
is quoted here is no longer in that file.

## The scores

| Seat | Score | Verdict |
| --- | --- | --- |
| Game player | 6/10 | A lovely pitch with a hands-off middle. I'd play it, but as written I spend half the run watching and the dullest part comes first. |
| Investor | 4/10 | The first idea here with a route to the card game I'm actually backing, wrapped around a borrowed premise nobody has cleared and five times the build cost of anything so far. |
| CMO | 6/10 | The first idea here with a built-in reason to return, wrapped in a name and a theme that walk away from the brand. |
| Senior developer | 6/10 | The tech paragraph is the best part of the doc. Build that first and the rest gets cheaper. |
| Founder | 5/10 | The first idea with a real bridge to my game, bolted onto the biggest detour yet. Build the bridge, not the detour. |

## Where all five agree

- **One god in the first build.** Five out of five.
- **Six fixtures, about five minutes.** Five out of five.
- **Cut the essence tags and the 2/4/6 synergies.** Not "later". Gone. Four
  seats said so in nearly the same words.
- **The shop should be a hand of cards.** Deal three, pick one. The founder
  wants it made the core of Prepare, not a suggestion. The investor and the
  developer both want it built first. The player points out the doc currently
  describes the shop two different ways, and they are different games to
  play.
- **The seeded, replayable fight is the best technical idea in the doc.** The
  developer wants it built and tested before any screen is drawn.
- **"The game you finish is not the game you started" is the hook.** The
  player would tell someone about it. The CMO would put it on the landing
  page today. The founder hears requirements changing mid-sprint.
- **Keep theme out of the rules.** Games 1 and 2 both hard-code their product
  lists inside the Gleam rules. If game 3 does the same, game 4 is another
  from-scratch rewrite.

## Where they disagree

These are the useful arguments. Each needs a decision.

**1. Something to do during the fight.**
The player wants one tap, once per fight, plus a fast-forward: "Not fun to
watch untouched for 30 seconds, six times." The CMO agrees: it gives people a
moment that was theirs. The developer says not in the first build, because
any live input breaks replay unless it's recorded with its tick.

**2. The turtle.**
The player and the CMO want the turtle carrying the world and reacting to the
fight. The CMO adds: "Otherwise rename the site." The founder says: "This is
the game where the turtles stop."

**3. How much game to keep.**
The founder and the investor would cut Eras 3 and 4 entirely until six
fixtures have proved Era 2 is fun. The CMO worries the other way: a first
build that stops at Era 2 means the hook lands exactly once. The player would
shorten Era 1 to a single fixture so the rules change inside the first two
minutes.

**4. Where the sponsor ads go.**
Four seats want the ads back as match sponsors. The player doesn't want them
before kick-off: "another wait in front of a wait". Read them over the fight,
as commentary. The founder wants them written about software this time.

**5. Yin and Yang.**
The CMO would take the names off anything a player sees: "The chickens are
the brand; the mythology is scaffolding." The brief asks for the gods Yin and
Yang battling. That's David's call.

**6. The name.**
The CMO wants to lead with the chickens: "League of Chickens" is the name
people will say out loud. The investor only asks that the novel stays out of
the name and the folder.

## New things the doc doesn't cover

- **The novel.** The brief takes a feature from _Low Dimensional Game_ and
  the generated plan says "inspired by" it on its cover. Yin and Yang are
  nobody's property. A specific author's gods fighting with small stone men
  may be. Nobody has checked. The investor asks that the premise be written
  in our own words, leaning on the public myth, and that the novel's name
  comes off anything public. (Investor. Not legal advice.)
- **The card game itself has one sentence written about it.** The founder:
  "I can't judge 'closer' without a destination. That is the real problem,
  and it's mine to fix." A re-skin can't be planned towards a game that
  doesn't exist on paper.
- **Nothing says what's saved.** Game 1 loses your level when the tab closes.
  Game 2 loses everything on refresh. A ten-minute run on a phone dies with
  one phone call. The developer wants a save after every fixture. The CMO
  wants a "What's remembered" section: season results, flocks beaten, one
  unlock per finished season.
- **The seed is a sharing feature, not only a testing one.** The CMO: a daily
  fixture everyone plays, and a result you can copy and send.
- **No numbers.** Dominance starts at 100 and each chicken takes "some". The
  player can't tell whether losing is even possible in six fixtures, and
  "more Divinity if you won" could let one early loss snowball.
- **Fights need a guaranteed end.** Slingers that can't be reached, eggs that
  keep hatching. Without a tick limit and a unit cap a fight can run forever.
- **No cost.** Games 1 and 2 took about a day each. This will not, and the
  doc gives no estimate. The investor wants a number of days, and a stop when
  it's spent.
- **A third copy of everything.** Speech, storage, the frame loop and the ad
  list are already written twice. The developer wants them pulled into one
  place before a third copy appears, with one build script and a check that
  the committed `js/` matches a fresh build.
- **Drag and drop on a grid** is harder than anything in games 1 and 2.

## The road back to the card game

The three options in game-3.md, and what the team made of them.

| Option | Founder | Investor | Developer |
| --- | --- | --- | --- |
| 1. The shop as a hand of cards | Yes, and required. "Without it I'd score this a 3." | Yes, build it first. | Yes. |
| 2. The gods as stakeholders | Yes. "It costs only words. 'Works On My Mountain' is the right voice." | No view. | No view. |
| 3. Plan the re-skin | Half. Keep theme out of the rules now. Don't promise "stone men become developers" until the card game is written down, "or we'll design the card game by find-and-replace". | Build the engine theme-free so this is real. | Keep names and text out of the Gleam rules so a re-skin is data. |

The founder's test for option 3: prove the engine is theme-free by shipping
one developer-themed card in the first build.

## What losing costs

Three seats had an idea, and they fit together:

- **CMO:** the chickens rename the world, and it stays renamed on your title
  screen until you win.
- **Game player:** nothing I can't get back in one press. Put the joke in the
  league table.
- **Founder:** make it a developer joke, like the refresh penalty was.

## Each seat's top three asks before building

**Game player**

1. Give me one thing to do mid-fight, once per fight, plus a fast-forward.
2. Shorten Era 1 to one fixture.
3. Put numbers on Dominance loss and Divinity income, and show a losing run
   and a winning run on paper.

**Investor**

1. Find out who holds the rights to the novel, and rewrite the premise in our
   own words.
2. Put a number of days on the first build and stop when it's spent.
3. Build the card hand and the seeded fight first, as a shared module.

**CMO**

1. Write a "What's remembered" section.
2. Use the seed for sharing: a daily fixture and a result you can copy.
3. Settle the name and the turtle's job before the folder exists, and add
   the "coming soon" card to the landing page. The style for it is already
   written and unused (`index.html:77-80`).

**Senior developer**

1. One build script, and a CI job that builds, runs tests and fails if the
   committed `js/` differs from a fresh build.
2. A seeded fight in Gleam with a fixed tick and a tick limit, with tests,
   before any screen is drawn.
3. Pull the shared shell code into one place and fix it once.

**Founder**

1. One page on the card game before a line is written.
2. Make the hand of cards the core of Prepare.
3. Write the engine so no rule mentions stone or chickens, and prove it with
   one developer-themed card in the first build.

## What this means for game-3.md

**Settled by the team, unless David objects.** These can go straight into the
next draft:

- One god. Six fixtures. Eras 1 and 2 only.
- The shop is a hand of three cards. The "spend Divinity on what you like"
  version goes.
- Essence tags, synergies, flipping tiles, god avatars and relics are cut,
  not parked.
- The fight is seeded, runs on a fixed tick, has a tick limit, and has tests
  before it has a screen.
- No stone, chickens or card text inside the rules. Theme is data.
- The run saves after every fixture.
- A "What's remembered" section and real numbers for Dominance and Divinity.

**David's calls.** The team split on these, or they were never the team's to
make:

1. One tap mid-fight, or hands off?
2. Does the turtle carry the world, or do the turtles stop here?
3. Do Yin and Yang stay in what the player sees?
4. One fixture of Era 1, or three?
5. How should the novel be credited, if at all, and is the premise rewritten
   to lean on the public myth?
6. A budget in days for the first build.
7. Does the one-page description of the card game get written before game 3
   starts? The founder's seat says it must.
