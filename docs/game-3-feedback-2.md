# Game 3, stone men vs the League of Chickens: feedback loop 2

Reviewed 28 November 2026 by the five seats in [red-team.md](red-team.md).
They reviewed the third draft of [game-3.md](game-3.md), with David's eight
changes in it, alongside the first build in `league-of-chickens/`. Each seat
reviewed alone and none saw the others' notes.

Nobody played the game. They read the plan and the code, and three of them
ran the tests or the balance run. None of the eight changes is built, so
everything said about them is feedback on words.

Nothing in game-3.md has been changed in response yet. That waits for David's
calls at the bottom of this page.

## The scores

| Seat | Loop 1 | Loop 2 | Verdict |
| --- | --- | --- | --- |
| Game player | 6 | 6 | More real decisions than draft 1, but as written I'd spend the five minutes in card menus and walking, squinting at 26px squares, and one bad fight at fixture 3 decides the season. |
| Investor | 4 | 5 | A rewrite of a ten-minute build, which is fine, but it spends the next round on auto-battler plumbing and still names nobody who pays. |
| CMO | 6 | 6 | A better game to play and a worse one to pass on: it adds permanent death, the best story engine yet, then gives the dead no names and the player nothing to send. |
| Senior developer | 6 | 5 | The first build is a sound base with one real movement bug. Draft 3 stacks its riskiest change on top of that exact bug, with no build order and no test plan. |
| Founder | 5 | 5 | Three good card-game sentences, then most of the build goes on a bigger battlefield. A better auto-battler, and still not my game. |

The senior developer also scored the first build as code: 7 out of 10.

## The eight changes, seat by seat

| Change | Player | Investor | CMO | Developer | Founder |
| --- | --- | --- | --- | --- | --- |
| 1. Wider battlefield | Change | Change | Change | Keep | Change |
| 2. No man's land and paths | Keep | Cut for now | Keep | Change | Cut |
| 3. Start with nothing, draft three | Change | Keep | Change | Keep | Keep |
| 4. The dead stay dead | Change | Keep | Keep | Keep | Keep |
| 5. Divinity buys picks | Change | Keep | Change | Keep | Keep, go further |
| 6. A new card type every round | Change | Change | Change | Change | Change |
| 7. Attack animation, no circles | Keep | Change | Keep | Keep | Cut for now |
| 8. Divinity scales with unit levels | Keep | Cut until settled | Cut from this draft | Change | Change |

Nobody said cut to the draft, permanent death or Divinity buying picks.
Nobody said keep as written to the new card every round.

## Where all five agree

- **Cut the second miracle at fixture 6.** Five out of five. The player: "It
  arrives for one fight."
- **Cut Flyers.** Five out of five. The player: "They cancel paths two rounds
  after I've learned them." The developer: "A second movement system."
- **Six new things across six rounds is too many.** All five said change. The
  player wants four, with nothing new at fixture 6. The CMO wants two big
  announcements and the rest as one line of commentary: "One 'Fine' is a
  joke; six is a modal."
- **Change 8 can't be built until David says what he meant.** Four seats said
  so outright. The player backs the draft's reading (each chicken pays by its
  own level) and rejects "blessings cost more as you level", which "punishes
  the fun".
- **The draft, permanent death and Divinity-for-picks are the best of the
  eight.** The investor and the founder call them the card game. The CMO
  calls permanent death "the first thing here a player would retell".

## Where they disagree

**1. No man's land and paths.**
The player and the CMO want it: paths make Prepare a decision, and "they came
in through the bottom" is a story. The founder and the investor would cut it:
it is the most expensive of the eight and nothing in it carries to the card
game. The developer would keep it but build it last, in three steps: fixed
paths, then movement on them, then units blocking.

**2. How wide.**
Fourteen columns on a phone held upright is about 26px a square, where the
first build has about 60. The player wants 10 by 6, and sideways only if
upright can't give 40px squares. The CMO says upright has to be the designed
case, because links open upright. The investor and the developer say pick one
way up and build that. The founder would keep 6 by 8 until cards are the
game.

**3. Permanent death.**
Four seats keep it. The player wants it softer: the dead miss the next
fixture, then come back, with full permanent death only if the balance run
survives it. The CMO keeps it only with named stone men and an honour roll:
"Without them it's just rage-quits."

**4. What banked Divinity buys.**
The draft says another one-from-three pick for every 8. The player says at
that price it's free money. The founder wants it to pay a printed cost on
each card, not buy another pick. The CMO wants the rule said in one line on
screen "or it reads as punishment".

**5. Animation.**
The player, the CMO and the developer keep it: it's shell-only, the fight
already reports every hit, and it's "the cheapest way to make a clip worth
sending". The investor would drop the circles and defer the lunge. The
founder would cut it for now.

**6. The opening.**
The CMO wants a fight inside the first 20 seconds: one pick, a small
skirmish, then two more. The player wants one hand of five, keep three, with
fixture 1's flock and paths in view. The other three keep the draft as
written.

## What the numbers say

From the player's and the developer's runs of the balance simulation on the
first build's rules. These are the first build's numbers, with cards picked
at random and nobody repositioned. They are a warning, not a forecast.

- **Permanent death on today's numbers is brutal.** A careful player loses
  2.3 of 6 stone men at fixture 3 and 3.5 of 7 at fixture 5, and is wiped out
  in 59% of fixture 6s. A player who never blesses is wiped out in 72% of
  fixture 3s.
- **Spend or keep isn't a choice at 8 Divinity a pick.** Fixture 1 pays 15 in
  total. Bless once and 10 is left; never bless and 15 is left. Both buy one
  pick. Later on, never blessing leaves 22 to 32, which is three picks a
  round.
- **The clock.** Fights stop at 30 seconds. Fixture 3 already averages 23 to
  26, and 6% of all fights hit the limit. Six more columns to walk, at about
  one square a second, and queues in one-wide paths, mean more fights time
  out. Every chicken alive at time takes Dominance.
- **The pity rule may save nobody late on.** Survivors at fixtures 5 and 6
  take 18 to 19 of the 20 Dominance.
- **Slingers can't throw across.** Their range is 3.2 squares. No man's land
  in the draft is 6 wide.

## Bugs in the first build

Found by the senior developer. The first was verified by running; I checked
the second and third against the code and they hold.

| Bug | Where | What happens | When to fix |
| --- | --- | --- | --- |
| Queued units never attack | `src/fight.gleam`, `walk` | A stone man behind a friend is pushed straight back and never reaches the target. Three in a column against one target: only the front one strikes in the whole fight. | Now. It survives the rewrite and is fatal in a one-wide path. |
| Refresh undoes a fight | `app.js`, `startFight` | The fight isn't saved when it starts. Refresh mid-fight and you're back in Prepare with the same fixture to re-place and refight. | In the rewrite, and it has to be. With permanent death it is a free undo. |
| Second press at season end | `app.js`, `afterResult` | "Final whistle" keeps focus under the end screen. Pressing Enter again throws an error. | Now. One line. |
| An empty army can't be saved | `src/season.gleam`, `decode` | Can't happen today. Certain to happen once stone men can all die. | In the rewrite. Keep the test. |
| New season wipes a saved run | `app.js` | No "are you sure", and the flocks beaten in that run are never counted. | In the rewrite. |

Checked and found fine: the compiled `js/` matches a fresh build exactly, the
rebuild recipe in the README works, all 26 tests pass, and a save made while
choosing who to carve loads correctly.

## New things the plan doesn't cover

- **A build order.** The developer's, which keeps a working, tested game at
  every step:
  1. Fix `walk`. Add a test that nobody stands idle all fight.
  2. The wide grid, sides as columns, on open ground.
  3. Animation, no circles.
  4. The new season on open ground: draft, permanent death, healing, pity,
     Divinity for picks, the new save, and the balance run with a spender and
     a hoarder.
  5. Levels for each unit.
  6. The path maker on its own, tested over 10,000 seeds.
  7. Movement on paths, then blocking.
  8. The deck as a table, one new card at a time.

  The player would start somewhere else: paths and the wide board first, to
  measure fight length before anything is built on top.
- **Named stone men.** The CMO: "Nobody retells 'my Flint died'." Name each
  one at the draft, and keep an honour roll.
- **Something to send.** The end screen is a dead end. The CMO wants a result
  you can copy: who survived, how many rounds, what the world is called, the
  seed. The game's page also has no link preview.
- **"What's remembered".** The second draft had this section and the third
  dropped it. The save format is changing and nothing says which stats
  survive.
- **Fast-forward.** The player asked in loop 1 and is asking again.
- **A winning run and a losing run on paper.** Also asked in loop 1.
- **Telling stone men apart.** Today all three builds are the same face, told
  apart only by the colour of the circle that change 7 removes. The shapes
  have to exist before the circles go.
- **Paths that don't share a square.** "At least two paths" isn't enough if
  both go through the same square. That's one door.
- **Targets a unit can reach.** Units pick the nearest enemy in a straight
  line. With ground they can't cross, they'll chase targets they can't get
  to.
- **Theme still leaks.** The founder: swapping `theme.js` doesn't re-skin the
  game. "Stone man" and "chickens own the world" are written into `app.js`,
  and the rules say `Chisel`, `carve`, `divinity` and `blessed`.
- **The card code isn't a card game yet.** The founder: there is a hand, a
  deal and a pick. No deck, no discard, no cost, no card played mid-fight. "A
  'hand' you take one from and never hold is a shop."

## The road back to the card game

The founder's smallest step: **make blessings cards.** A hand of three held
into the fight, each with a Divinity cost, played by tapping a square, then
discarded. The fight already takes a tap and a cost, so most of the work is
in the season and the shell.

In a developer's week, the founder would call the draft Monday ("you start
with an empty sprint"), permanent death burnout, the pity rule "the
contractor: an emergency hire nobody wanted", Level up a promotion ("more
health, more meetings"), the second miracle a hotfix ("strong now, costs you
next round"), and Divinity goodwill ("spend it on today's fire or save it for
the roadmap").

The one-page description of the card game still doesn't exist. The founder
and the investor both asked for it in loop 1. The founder would stop game 3
work until it's written. The investor wants it to say who pays.

## One thing to decide before pushing

The investor checked the public pages. The novel's name, Yin and Yang appear
nowhere in `league-of-chickens/`, the landing page or the README.

They do appear in `docs/`. Commit `8c007cf` added `docs/game-3.md`,
`docs/game-3-feedback-1.md` and the generated plan PDF, which name the novel
and say the idea comes from it. The site is served from the root of `main`,
so pushing that commit publishes those files. It has not been pushed.

## Each seat's top three asks before building

**Game player**
1. Build paths and the wide board alone on the current rules, and measure
   fight length and timeouts before anything else.
2. Give the balance run a spend-or-keep player and a hoarder. Show one
   winning and one losing season on paper, with stone men lost per fixture.
3. Mock one fight frame at 390px wide, with a level 2 Slinger on blessed
   ground, before committing to 14 columns.

**Investor**
1. Don't push `8c007cf` as it stands. Take `docs/` out of the published tree,
   or strip the novel's name and the PDF, and decide the credit question.
2. Write the one-page card game, including who pays, how much and when.
3. Build changes 3, 4 and 5 on the existing grid first. Set a stop: two build
   sittings, then play.

**CMO**
1. Name every stone man at the draft, and write the end screen as a result
   you can copy.
2. Write "What's remembered" into game-3.md: the honour roll, the renamed
   world, the longest-lived stone man.
3. Settle the name and the turtle. Lead with "League of Chickens". Put the
   world on the turtle's back on the board, or drop the caption.

**Senior developer**
1. David answers what change 8 means, and whether a unit can block a path.
2. Tests over 1,000 or more seeds: every fight ends, paths connect and don't
   share squares, and no living unit goes long without moving or striking.
3. The balance run gets spend-or-keep players and reports army size per
   fixture, picks per round, how often pity fires, and the win rate after an
   early death.

**Founder**
1. Write the card game page first, and stop game 3 work until it exists.
2. Make blessings cards: held, costed, played, discarded.
3. Make the re-skin real: move the strings out of `app.js`, give the rules
   neutral words, and add one developer card.

## What this means for game-3.md

**Settled, unless David says otherwise.** All five agree, so the next draft
takes these in:

- Flyers and the second miracle are cut.
- The schedule of new cards is thinned.
- The `walk` bug and the end-of-season double press get fixed before anything
  new is built.
- A fight is marked as started when it starts, so a refresh can't undo it.
- The balance run gets a spender and a hoarder before the Divinity price is
  set.
- "What's remembered" goes back into the plan.
- Stone men get shapes of their own before the circles go.

**David's calls.** The seats split, or the question is his alone:

1. What does "Divinity should be scaled based on unit levels" mean?
2. Paths now, paths last, or no paths? The player and the CMO want them. The
   founder and the investor don't. The developer says last.
3. How wide, and which way up? 14 by 6 is about 26px a square on an upright
   phone.
4. Is death permanent, or do the dead sit out one fixture?
5. Does banked Divinity buy another pick, or pay a cost printed on a card?
6. Do blessings become cards you hold?
7. Do stone men get names?
8. What happens to `docs/` before the next push?
9. Does the card game page get written before the next build? Two seats have
   now asked twice.
