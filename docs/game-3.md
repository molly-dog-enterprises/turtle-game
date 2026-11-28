# Game 3: stone men vs the League of Chickens

Status: a first build exists in `league-of-chickens/`. This is the third
draft of the plan. It takes in what David saw when he played that build. The
changes below are not built yet.

- [Feedback loop 1](game-3-feedback-1.md) was on the first draft.
- [Feedback loop 2](game-3-feedback-2.md) is the red team on this draft.

"Stone men vs the League of Chickens" is a placeholder title, not a decision.

## Where this comes from

In order of authority:

1. **David's brief (28 November 2026).** Take a feature from the novel _Low
   Dimensional Game_: the gods Yin and Yang battling with small stone men.
   Make it single player. Instead of fighting other stone men, the stone men
   battle a league of chickens.
2. **David's follow-up, after feedback loop 1.** Simplify. During a fight,
   you (the god) gain Divinity for every chicken killed. You spend it to
   empower your side.
3. **David's notes after playing the first build.** Eight changes, listed in
   [What changes in this draft](#what-changes-in-this-draft). Where they
   disagree with anything older in this file, they win.
4. **The generated plan**,
   [Yin_Yang_Stone_Men_Autobattler_GDD.pdf](Yin_Yang_Stone_Men_Autobattler_GDD.pdf).
   A parts bin.
5. **Suggestions**, marked _Suggestion_. Proposals to argue with, not
   decisions.

The long-term goal sits behind all of it: a card game about a software
developer's day-to-day woes. See
[The road back](#the-road-back-to-the-developer-card-game).

## The pitch

You are a god looking down on a small painted world. On one side, the stone
men you chose. On the other, a league of chickens. Between them, no man's
land, with only a few ways through, and the ways through are different every
round. You draft your stone men, place them against the paths, and they fight
on their own. Every chicken that dies pays you Divinity. Spend it now to
bless the ground, or keep it and draw more cards next round. Stone men who
die stay dead.

## What the first build is

Built and playable: six fixtures on a 6 by 8 portrait grid, a hand of three
cards before each fight (pick one), Blessed Ground at 5, 8, then 11 Divinity,
chisels from fixture 4, a saved run, and the world renamed when you lose. The
fight is seeded and replayable, with 26 tests and a headless balance run.

What that balance run said, over 300 seasons: a player who never blesses wins
4%, one who blesses random squares wins 47%, one who blesses where the
fighting is wins 84%. Fixture 6 is much harder than the rest.

What David said after playing it:

- The battle feels too small.
- Card selection feels very limiting.
- The units need attack animation, and the circles round them should go.

## What changes in this draft

David's eight notes, in his order. Each one is expanded in its own section
below.

1. **A wider battlefield.** Smaller units, a wider screen. Picture a phone
   held sideways as the play area.
2. **No man's land.** A gap between the two sides, with paths through it that
   change every round, so repositioning matters.
3. **Start with nothing, then draft.** At round 0 you have no units. You get
   three rounds of picking, one card from three each time.
4. **The dead stay dead.** Only units alive at the end of a round are there
   for the next one.
5. **Divinity buys picks.** Divinity left at the end of a round decides how
   many rounds of card selection you get.
6. **New card types every round.** Not one big change at fixture 4.
7. **Attack animation, no circles.**
8. **Divinity scales with unit levels.**

### 1. A wider battlefield

The first build's grid is 6 wide and 8 tall, top against bottom. It reads as
a narrow corridor.

_Suggestion:_ turn it on its side and stretch it. 14 squares wide, 6 tall.
Stone men on the left, chickens on the right.

| Columns | What's there |
| --- | --- |
| 1 to 4 | Your side. You place stone men here. |
| 5 to 10 | No man's land. |
| 11 to 14 | The chickens' side. |

That's 84 squares where the first build has 48, with units drawn at a little
over half the size.

Two things need a decision:

- **Does the phone have to be held sideways?** _Suggestion:_ no. The board is
  a wide strip and works both ways up. Held upright, the board sits across
  the top with the cards under it. Held sideways, the board fills the screen
  and the cards slide over the bottom edge.
- **Thumbs.** Squares are smaller, so tapping one to bless it is harder.
  Blessed Ground is a 3 by 3 patch, which helps: you only have to land within
  a square of where you meant.

### 2. No man's land, and the paths through it

No man's land can't be crossed, except along paths. Every round the paths are
different. You see them before you place anyone.

_Suggestion:_

- No man's land is rough ground with two or three paths cut through it. A
  path is one square wide and can bend.
- The paths are made from the run's seed, so the same seed gives the same
  season. There are always at least two.
- Units walk the shortest way through to their target.
- Slingers can throw across the gap. Nobody else can reach over it.
- You can bless a path. A patch of Blessed Ground on a path the chickens are
  pouring down is the best blessing in the game, and now there's a reason to
  place a Shieldbearer in the mouth of one.

What this does to Prepare: the right placement last round is the wrong one
this round. Put everyone by the top path and the chickens walk in through the
bottom.

What's open:

- Do both sides have to cross, or do the chickens always come to you?
  _Suggestion:_ both sides walk in, and the fight happens wherever they meet.
  That is usually inside a path, which is the point.
- Can a path be blocked by a unit standing in it? _Suggestion:_ yes. One
  square wide means one unit wide. A Shieldbearer in a path is a door.

### 3. Start with nothing, then draft

You begin the season with no stone men at all.

- **Round 0, the draft.** Three picks, each one card from three. Three stone
  men of your choosing, where the first build handed you the same three every
  time.
- Then fixture 1.

### 4. The dead stay dead

A stone man who dies in a fight is gone for the rest of the season. Only the
ones standing at the final whistle go on to the next round.

_Suggestion:_ survivors are healed in full between rounds. Otherwise you'd
carry a row of nearly dead stone men into a fight they can't win.

**The risk to watch.** This is a spiral. Lose stone men, so the next fight is
harder, so you lose more. The first build doesn't have it, because everyone
comes back. Two things push against it:

- Card picks top the army back up (see 5).
- _Suggestion:_ a floor. If you start a round with fewer than three stone
  men, the gods deal you extra picks until you've had the chance to reach
  three. Call it pity. It stops a bad round ending the season one fight
  before the scoreboard says so.

### 5. Divinity buys picks

This reverses the second draft, where cards were free and unspent Divinity
drained away.

Now Divinity has two jobs, and they pull against each other:

- **Spend it during the fight** on Blessed Ground, to keep stone men alive.
- **Keep it** and get more card picks before the next round.

_Suggestion:_

- Every round gives you one pick for free.
- Each 8 Divinity you finish the fight with buys one more pick, up to four
  picks in a round.
- Each pick is one card from three, the same as the draft.
- Divinity you don't turn into picks is gone. Nothing carries over.
- You still start every fight with 5, enough for one blessing.

The numbers are there to be argued with. The balance run sets them.

**The second risk to watch.** This one runs the other way to the spiral in
4, and they stack. A fight that goes well leaves you with living stone men
and spare Divinity, so more picks. A fight that goes badly leaves you with
neither. The free pick and the pity rule are the floor. Whether that's enough
is the first thing to measure.

### 6. New card types every round

The first build has three card types until fixture 4, then six. David's
note: that is too limiting.

One new kind of card joins the deck every round, and so does one new thing on
the chickens' side. The gods no longer change the rules once. They change
them every week.

_Suggestion:_

| Before | New in your deck | New in the League |
| --- | --- | --- |
| The draft | Boulder (health), Flint (attack), Pebble (speed) | |
| Fixture 1 | | Hens |
| Fixture 2 | Shieldbearer chisel: draws attacks | Chicks: fast, weak, lots of them |
| Fixture 3 | Slinger chisel: throws across no man's land | A boss |
| Fixture 4 | Level up: one stone man gains a level | Roosters: speed up the flock |
| Fixture 5 | Stalker chisel: goes for chicks and roosters | Flyers: cross no man's land without a path |
| Fixture 6 | A second miracle to cast mid-fight | The League champions |

Everything in the "new" columns is a suggestion. The Level up card, Flyers
and the second miracle are new ideas in this draft and nobody has argued with
them yet.

Each new card is announced the way the Era change was: without warning, and
with great confidence. Six sets of patch notes in a season.

**What this costs.** Two Eras were a deliberate cut. The red team asked for
less, and this adds five new things to build, test and balance. The trade is
David's to make and he has made it: the first build's deck was too thin to be
a game.

### 7. Attack animation, no circles

- The coloured circle round each stone man goes.
- A unit that attacks lunges at its target and comes back. A Slinger's stone
  flies. A hen pecks. The target flinches.
- With the circle gone, something else has to say which stone man is which.
  _Suggestion:_ shape and size. A Boulder is big and squat, a Flint is tall
  and narrow, a Pebble is small. Carvings keep their badge. A level shows as
  pips.
- Blessed stone men still glow.

None of this touches the rules. The fight already reports every hit.

### 8. Divinity scales with unit levels

In the first build, a dead chicken pays its base value times the flock's
level, and the flock's level comes from the fixture number.

This draft reads David's note as: **units have levels of their own, and a
chicken pays out by its own level.**

- Every chicken has a level. A flock can mix them: four level 1 hens and one
  level 3 hen. The level 3 hen is tougher, and worth three times as much.
- Payout is base value times that chicken's level.

| Chicken | Base Divinity |
| --- | --- |
| Chick | 1 |
| Hen | 2 |
| Rooster | 5 |
| Boss | 15 |

- Stone men have levels too, raised by the Level up card. _Suggestion:_ a
  level adds health and attack.

**This reading may be wrong.** The note could also mean that what you earn
depends on the level of the stone man who made the kill, or that a blessing
costs more as your stone men level up. They are different games. It's the
first open question below.

## The core loop

1. **Round 0: draft.** Three picks. You now have three stone men.
2. **Prepare.** See this round's flock and this round's paths. Place your
   stone men on your side.
3. **Fight.** They fight on their own. Dead chickens pay Divinity. Tap to
   bless the ground. Dead stone men are gone for good.
4. **Result.** Every chicken left alive takes some of your World Dominance.
5. **Picks.** One free, plus one for each 8 Divinity you kept. This round's
   new card type is in the deck.
6. **Next fixture.** The game saves. Back to Prepare.

Six fixtures. Hit 0 Dominance and the chickens own the world. Lose every
stone man and the pity rule deals you back in.

## What stays from the first build

- One god, six fixtures, about five minutes.
- Blessed Ground: a 3 by 3 patch for 4 seconds, 50% more damage dealt and
  half taken, costing 5, then 8, then 11.
- You start each fight with 5 Divinity.
- The seeded, replayable fight on a fixed tick with a hard time limit.
- Theme as data. No rule mentions stone or chickens.
- World Dominance, the saved run, the renamed world when you lose.
- Match sponsors read out as commentary.

## Tech

Still Gleam for the rules, compiled to JavaScript, with a flat shell.

What this draft does to the code that exists:

- **Paths need route-finding.** In the first build a unit walks in a straight
  line at its target. With ground that can't be crossed, it has to find a way
  round. This is the largest single piece of new work, and the most likely
  place for a unit to get stuck.
- **The grid changes shape.** The grid size is two constants, but which half
  is "yours" is written as rows in several places.
- **The season changes shape.** Armies that shrink, picks that depend on
  Divinity, a deck that grows. Most of `season.gleam` is rewritten. The saved
  run format changes with it.
- **The fight stays a pure function.** The paths are part of the setup, made
  from the seed. Same setup, same seed, same taps, same fight.
- **Every number is reset.** The balance run exists and is the way to do it.
  It needs a player that makes the spend-or-keep choice, or it can't measure
  the thing this draft adds.

## The road back to the developer card game

The goal is a card game about a software developer's day-to-day woes. Game 3
isn't that game. This draft moves it closer in three ways:

1. **You build your hand.** Starting with nothing and drafting is how a card
   game starts.
2. **A deck that grows every round.** New card types arriving on a schedule
   is a card game's release cadence, and six sets of patch notes is a
   developer's week.
3. **A currency with two uses.** Spend it now or bank it for cards. That
   choice is the middle of most card games.

Still true from the last draft: Blessed Ground is the first card you play
mid-fight, the second miracle at fixture 6 is the second, and the re-skin
waits until the card game has a page of its own.

## Open questions

New in this draft, for David:

- **What does "Divinity should be scaled based on unit levels" mean?** This
  draft says each chicken pays by its own level. See 8.
- **Sideways only, or both ways up?** This draft says both.
- **Are survivors healed between rounds?** This draft says yes, in full.
- **Is there a pity rule?** This draft says yes: you always get the chance to
  reach three stone men.
- **How much Divinity buys a pick, and how many picks at most?** This draft
  says 8, and four.
- **Which new card comes when?** The table in 6 is a first guess.
- **Is "Era" still a word in the game** now the rules change every round?

Still open from earlier drafts:

- Does the turtle carry the world? The first build says yes, quietly.
- Do the names Yin and Yang appear in front of the player? The first build
  leaves them out.
- How is the novel credited, if at all?
- Does the one-page description of the card game get written before more of
  game 3 is built?
- What's it called? The folder is `league-of-chickens/` for now.
