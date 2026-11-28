# Game 3: stone men vs the League of Chickens

Status: the second build is in `league-of-chickens/`. It builds this third
draft of the plan. [What the second build is](#what-the-second-build-is)
says what went in, what was left out, and where the numbers ended up. Where
that section and a _Suggestion_ further down disagree, the build follows that
section.

- [Feedback loop 1](game-3-feedback-1.md) was on the first draft.
- [Feedback loop 2](game-3-feedback-2.md) is the red team on this draft, as
  it stood before David's note on resurrection. That note is now in sections
  4 and 5. The rest of loop 2 has not been taken in yet.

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
4. **David's note after feedback loop 2.** Divinity can be spent to resurrect
   units. Only at the end of a round, before the new cards. Divinity carries
   over, and there is a small bonus for completing each round.
5. **The generated plan**,
   [Yin_Yang_Stone_Men_Autobattler_GDD.pdf](Yin_Yang_Stone_Men_Autobattler_GDD.pdf).
   A parts bin.
6. **Suggestions**, marked _Suggestion_. Proposals to argue with, not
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
bless the ground, or keep it to raise your dead and draw more cards. Stone
men who die stay dead, unless you pay to bring them back.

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

## What the second build is

Built from David's eight changes and his note on resurrection, with the
points all five red team seats agreed on in loop 2.

**In**

- A board 12 squares wide and 6 tall. Your side is 4 columns, no man's land
  is 4, the chickens' side is 4. It works with the phone upright or
  sideways.
- No man's land with two paths through it, now and then three, different
  every round. Paths never share a square. Units stand on whole squares, one
  to a square, and find their way round rough ground and round each other. A
  unit in a path blocks it.
- Start with nobody. Draft three. One free pick a round after that.
- The dead are gone unless you pay to bring them back, straight after the
  fight and before the cards.
- Divinity carries over. 5 to start, 5 for completing each round.
- One new card before fixtures 2, 3, 4 and 5: Shieldbearer, Slinger,
  Promotion (a level), Stalker.
- Chickens with levels of their own. A dead chicken pays its base value
  times its own level.
- Attack animation: a lunge, a flinch, a thrown stone. No circles. Each
  build has its own shape.
- Every stone man has a name. The end screen has a result you can copy.
- A times-two speed button during the fight.
- A fight is saved as started the moment it starts, so reloading the page
  can't take it back.

**Left out, on the red team's advice**

- Flyers and the second miracle. All five seats said cut.
- A new card at fixture 6, and the pity rule.

**Where the numbers ended up**

| Thing | Draft said | Build has | Why |
| --- | --- | --- | --- |
| Board | 14 by 6 | 12 by 6 | Bigger squares on an upright phone |
| Fight limit | 30 seconds | 45 seconds | There's further to walk |
| Blessed Ground | 5, 8, 11; 4 seconds; 50% more damage | 4, 6, 8; 6 seconds; double damage | At the old price nobody sensible would bless |
| Resurrection | 6, plus 3 carved, plus 3 a level | 10, plus 4 carved, plus 4 a level | At 6, hoarding for the dead beat everything |
| Extra pick | 8, up to three | 12, up to three | Same reason |
| Slinger range | not set | 5 squares | Has to reach across a 4-square gap |

**What the balance run says.** Forty seasons each, cards picked at random,
nobody repositioned. The code is `league-of-chickens/sim.mjs`.

| Player | Seasons won |
| --- | --- |
| Does nothing: never blesses, raises or buys | 0% |
| Hoarder: never blesses, spends it all on the dead and on picks | 38% |
| Spender: blesses twice a fight, raises the dead, buys picks | 50% |

Blessing a path is now the better use of Divinity, which is the first time
the numbers have said so. Fixture 6 is still much harder than the rest: it
takes 14 to 15 of the 20 Dominance on average. Forty seasons is a small
sample, and no bot moves its stone men to cover the paths, which is the
thing a person would do.

## What the third build changes

David's notes after playing the second build, all built:

- **Resurrection is cheaper and scales.** A plain stone man costs 4 to bring
  back, 2 more if he's carved and 2 more for each level. The first one you
  raise in a round is at that price, the second at one and a half times, the
  third at double, and so on.
- **A market, where every card has a price.** After the draft, each round
  puts five cards on sale and you buy as many as you can pay for. There is
  no free card after the draft. A card that is new that round is always on
  sale.

  | Card | Price |
  | --- | --- |
  | Pebble | 7 |
  | Flint, Boulder | 8 |
  | Shieldbearer chisel | 6 |
  | Slinger chisel | 8 |
  | Stalker chisel | 9 |
  | Promotion | 10 |

- **The round bonus is 8**, up from 5, so finishing a round always pays for
  somebody.
- **A bigger board with more no man's land.** 14 squares by 7. Your side is
  3 columns, no man's land is 8, theirs is 3. On a big screen the board is
  one and a half times the size it was. The fight limit is 60 seconds.
- **Six shapes of ground**, picked by the seed: two edge paths only; edges
  plus a winding middle; two winding paths; two with a crossing between
  them; a two-wide road plus one edge; three paths joined by a crossing.
- **Hold your ground.** Double-tap a stone man and he waits where he is,
  wearing a small shield. He never advances, fights whatever reaches him,
  and takes 15% less damage.
- **Fight speed is remembered** between rounds and between visits.

**What the balance run says now.** Thirty seasons each. A hoarder who never
blesses wins 77%. A spender who blesses twice a fight wins 53%. Doing
nothing wins 0%. Cheaper resurrection has put hoarding back in front, as it
was before the second build's repricing. That is the direct cost of making
the dead cheap, and the next thing to tune if it plays that way for a
person. The bots still never reposition and never use hold.

## What changes in this draft

David's eight notes, in his order. Each one is expanded in its own section
below.

1. **A wider battlefield.** Smaller units, a wider screen. Picture a phone
   held sideways as the play area.
2. **No man's land.** A gap between the two sides, with paths through it that
   change every round, so repositioning matters.
3. **Start with nothing, then draft.** At round 0 you have no units. You get
   three rounds of picking, one card from three each time.
4. **The dead stay dead, unless you pay.** Only units alive at the end of a
   round are there for the next one. Divinity can bring the dead back, at
   the end of the round and nowhere else.
5. **Divinity carries over and buys things.** It resurrects, it buys card
   picks, and what's left comes with you. Each round you complete pays a
   small bonus.
6. **New card types every round.** Not one big change at fixture 4.
7. **Attack animation, no circles.**
8. **Divinity scales with unit levels.**

### 1. A wider battlefield

The first build's grid is 6 wide and 8 tall, top against bottom. It reads as
a narrow corridor.

_Suggestion:_ turn it on its side and stretch it. 14 squares wide, 6 tall.
Stone men on the left, chickens on the right.

| Columns  | What's there                         |
| -------- | ------------------------------------ |
| 1 to 4   | Your side. You place stone men here. |
| 5 to 10  | No man's land.                       |
| 11 to 14 | The chickens' side.                  |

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
  square wide means o0.....00ne unit wide. A Shieldbearer in a path is a door.

### 3. Start with nothing, then draft

You begin the season with no stone men at all.

- **Round 0, the draft.** Three picks, each one card from three. Three stone
  men of your choosing, where the first build handed you the same three every
  time.
- Then fixture 1.

### 4. The dead stay dead, unless you pay

A stone man who dies in a fight is gone. Only the ones standing at the final
whistle go on to the next round.

**Resurrection.** At the end of the round, before the new cards, you can
spend Divinity to bring a dead stone man back. This is the only moment you
can do it. Not during the fight, and not once you've started picking cards.

_Suggestion:_

- Only stone men who died in the fight just finished can come back. Walk
  past them and they are gone for good.
- A resurrected stone man comes back whole: full health, same build, same
  carving, same level.
- The price follows what you're getting back. A plain stone man costs 6. Add
  3 if he's carved, and 3 for each level above the first.
- Survivors are healed in full between rounds, for nothing.

**What this does to the spiral.** Feedback loop 2 measured permanent death on
the first build's numbers and found it brutal: a careful player wiped out in
59% of fixture 6s. Resurrection is the way back. A bad round now costs you
Divinity, not the season, as long as you kept some.

_Suggestion:_ the pity rule from the earlier version of this section goes.
It was there to stop one bad round ending the season, and resurrection does
that job with a decision attached. If the balance run says otherwise, it
comes back.

### 5. Divinity carries over, and buys things

This reverses the second draft, where cards were free and unspent Divinity
drained away.

Divinity is now a purse you carry all season. It comes in two ways and goes
out three.

**In**

- Dead chickens, during the fight. See 8.
- A small bonus for completing each round. _Suggestion:_ 5, win or lose, as
  long as you still hold some World Dominance.

**Out**

| When                     | What                  | Cost                                |
| ------------------------ | --------------------- | ----------------------------------- |
| During the fight         | Blessed Ground        | 5, then 8, then 11 within one fight |
| End of the round, first  | Resurrect a stone man | 6 and up. See 4                     |
| End of the round, second | Extra card picks      | _Suggestion:_ 8 each                |

Whatever you don't spend comes with you into the next round.

_Suggestion:_

- Every round still gives you one pick for free.
- Extra picks are bought, one at a time, up to three more. Buying one spends
  the Divinity. David's earlier note said the Divinity left at the end
  "determines" how many picks you get. With a purse that carries over, this
  draft reads that as buying them, so the same Divinity isn't counted twice.
- The season starts with 5 Divinity. The bonus for each round replaces the 5
  the first build hands you at the start of every fight.

**The order matters.** Dead first, then cards. You decide who to bring back
before you see what the gods are offering. That is where the tension is: the
Shieldbearer you know, or a card you haven't seen.

**What carrying over changes.** In the first build every fight asked one
question: bless now or wait? Now every Divinity spent on a blessing is one
not spent on a stone man or a card, and a round you win easily pays for the
round you don't. It also means you can hoard. Feedback loop 2 found that at 8
a pick, a player who never blesses buys three picks a round. Carrying over
makes that worse unless the prices are right, so the balance run needs a
hoarder as well as a spender before any number here is trusted.

### 6. New card types every round

The first build has three card types until fixture 4, then six. David's
note: that is too limiting.

One new kind of card joins the deck every round, and so does one new thing on
the chickens' side. The gods no longer change the rules once. They change
them every week.

_Suggestion:_

| Before    | New in your deck                                 | New in the League                          |
| --------- | ------------------------------------------------ | ------------------------------------------ |
| The draft | Boulder (health), Flint (attack), Pebble (speed) |                                            |
| Fixture 1 |                                                  | Hens                                       |
| Fixture 2 | Shieldbearer chisel: draws attacks               | Chicks: fast, weak, lots of them           |
| Fixture 3 | Slinger chisel: throws across no man's land      | A boss                                     |
| Fixture 4 | Level up: one stone man gains a level            | Roosters: speed up the flock               |
| Fixture 5 | Stalker chisel: goes for chicks and roosters     | Flyers: cross no man's land without a path |
| Fixture 6 | A second miracle to cast mid-fight               | The League champions                       |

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
| ------- | ------------- |
| Chick   | 1             |
| Hen     | 2             |
| Rooster | 5             |
| Boss    | 15            |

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
   bless the ground.
4. **Result.** Every chicken left alive takes some of your World Dominance.
   You're paid the bonus for completing the round.
5. **Resurrect.** Spend Divinity to bring back any of the stone men who just
   died. Skip one and he's gone for good.
6. **Picks.** One free. Buy more with Divinity if you want them. This
   round's new card type is in the deck.
7. **Next fixture.** What's left of your Divinity comes with you. The game
   saves. Back to Prepare.

Six fixtures. Hit 0 Dominance and the chickens own the world.

## What stays from the first build

- One god, six fixtures, about five minutes.
- Blessed Ground: a 3 by 3 patch for 4 seconds, 50% more damage dealt and
  half taken, costing 5, then 8, then 11.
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
- **What does resurrection cost?** This draft says 6 for a plain stone man,
  3 more if he's carved and 3 more for each level.
- **Can you bring back someone who died rounds ago?** This draft says no:
  only the ones who died in the fight just finished.
- **How big is the bonus for completing a round, and do you get it if the
  chickens won the fight?** This draft says 5, and yes.
- **Are extra picks bought, or counted from what you hold?** This draft says
  bought, at 8 each, up to three more.
- **Does the pity rule go** now there's resurrection? This draft says yes.
- **What happens if every stone man dies and you can't afford any of them?**
  You still have the free pick, so you'd fight the next round with one stone
  man. Nothing in this draft stops that.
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
