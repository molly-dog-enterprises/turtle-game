# Game 2, Call me the hunter: red team review (final)

Reviewed 28 November 2026 by the five seats in [red-team.md](red-team.md).
Each seat reviewed alone and none saw the others' notes.

**How far to trust this.** Every seat read the code and the docs. Nobody
played the game or listened to the music. The senior developer also ran a
real build. The bugs below are worked out from the source and have not been
seen in a browser. Line numbers are the reviewers' own, from the code as it
stood at commit `4fe1838`.

## The scores

| Seat | Score | Verdict |
| --- | --- | --- |
| Game player | 7/10 | The better game. Herding turtles into a corner for one big swing is a real idea, but the chasm arrives late and the game runs out of new things around level 10. |
| Investor | 4/10 | A better game with the same answer to "who pays" (nobody), plus the only real legal exposure in the repo. |
| CMO | 5/10 | The best first impression of the set and the least reason to return: one refresh and everything you bought is gone. |
| Senior developer | 5/10 | More game, more shell, more ways to break. Two real rule bugs and a speech loop. |
| Founder | 3/10 | Better made, further away: it taught us to build shops and upgrades but threw away the first game's code to do it. |

## Where they agree

- **The hat is the best joke we have.** All five seats found it on their own.
  The shop says it does nothing. The code quietly gives you 10% more clock
  per size (`call-me-the-hunter/src/hunter.gleam:364-368`).
- **The shop is the most valuable thing built so far.** Earn, then spend
  between rounds, with costs that climb (player, investor, founder).
- **The best score is wrong.** It is saved every frame, so it counts points
  you then lose by dying, and it drops when you buy something. The way to a
  high score is to never use the shop (CMO, developer).
- **Game 1 did not make game 2 cheaper.** A second Gleam project, with the
  product list, the maths helpers and the speech code all written again
  (investor, founder, developer).

## Where they disagree

- **The handheld look.** The CMO loves it: "a screenshot that explains
  itself". The investor sees the only legal exposure in the repo: the shell
  says "TURTLE BOY" with "colour" underneath
  (`call-me-the-hunter/index.html:23-24`). Fine for a joke on GitHub Pages. A
  problem the day anyone charges money. That is the investor's reading, not
  legal advice.
- **Fix it or leave it?** Again, the player, the CMO and the developer each
  have fixes they want. The founder says: "Stop here."
- **The uncapped hat.** The founder and the CMO treat the hat as a secret
  worth keeping. The player points out it has no cap, so once you know, the
  clock stops mattering.

## Things that look broken

From the senior developer and the game player. All from reading the code.

1. **Free upgrades.** RESTART works from the shop
   (`call-me-the-hunter/src/hunter.gleam:252-257`). Clear a level, spend
   everything, press RESTART: your score goes back to where the level began
   and you keep what you bought. Repeat for a maxed hunter.
2. **The ad stays up over the shop and the death box.** Nothing resets the
   chasm when the level ends (`hunter.gleam:307-312`).
3. **A speech stutter loop.** If the level ends in the last 600ms of an open
   chasm, the ad is shown and spoken again every 650ms, each one cutting off
   the last (`call-me-the-hunter/app.js:364-367`).
4. **Mashing A hurts you.** The last catch is an A press. A on the death
   screen retries at once, so you skip it. A on the shop buys whatever the
   cursor is on (`app.js:466-474`).
5. **Held keys go dead or stick.** After a retry a held arrow does nothing.
   Alt-tab with a key down and the hunter keeps running.
6. **MENU wipes the whole run without asking**, and sits right beside RESTART.
7. **Speech has no try/catch here**, unlike game 1. If it throws inside the
   frame loop, the game freezes (`app.js:329-342`).
8. **The brief and the build disagree on scoring.** The brief says three
   turtles score 60 (`NEXT-VERSION.md:50`). The game pays 48. Nobody recorded
   which is right.

## Seat by seat

### Game player, 7/10

**What works**

- The net catches the instant I press A, with a rising blip per turtle.
- Multi-catch pays properly: 10, 25, 48, 81. Turtles all flee me, so they
  bunch up, and that rewards herding over chasing.
- The hat. After level 1 I have 20 to 25 points. Speed and net cost 30, the
  hat costs 5. So I buy the thing that "does nothing", and it quietly adds 3
  seconds. Lovely.
- Dying is fair: same level again, upgrades kept.

**What doesn't**

- I probably don't see a chasm in my first 30 seconds. The first crack comes
  at about 15 seconds, and levels 1 and 2 have 2 and 3 slow turtles. The
  headline joke likely shows up at level 3.
- At level 6 the turtles outrun me unless I've bought speed. Nobody tells me
  that.
- B is a gag I'd use twice. Random direction, and it can drop me in the hole.
- The music loop is two bars, about 3.8 seconds. Ten minutes is roughly 157
  repeats.

**Top three asks**

1. Make the first chasm happen in level 1, within 5 to 8 seconds.
2. Add a half-second pause before A does anything on the death and shop
   screens.
3. Give the clock more time as turtle numbers grow, or tell me speed is the
   upgrade I need by level 6.

**Could not check:** how the thumb stick feels on a phone, and whether
turtles get stuck jittering on rocks.

### Investor, 4/10

**What works**

- Still cheap. One commit built it from the brief on 7 November, with a
  polish pass the same evening.
- The music risk was handled well. The brief asked for something "as close to
  seven nation army as without copyright breach". What was built is a rising
  riff, synthesised, with no audio files. On paper it does not follow that
  song's line.
- The hat is honestly the most sellable idea here.
- The ad catalogue grew to 24.

**What doesn't**

- "TURTLE BOY colour" on a 160×144 four-shade screen is a wink at a trademark
  a famously protective company owns.
- Game 1 did not make game 2 cheaper.
- Still no payment, no sign-up, no visitor count.
- No tests in either project, so every later change costs a manual
  play-through.

**Top three asks**

1. Rename the console and drop "colour" before this goes anywhere near a
   store or a paid page.
2. Pull the ads, the voice and the shared maths into one module, so game 3
   starts with them for free.
3. Write down in the repo that the riff is original, with the date.

**Could not check:** whether the riff sounds too close to the song by ear,
and whether a lawyer would agree about the handheld look.

### CMO, 5/10

**What works**

- It looks like a thing. The purple handheld and the "TURTLE BOY colour"
  badge make a screenshot that explains itself.
- The hat is a secret, and secrets are what people tell friends.
- A returning player sees their best score on the title screen, and their
  music choice is remembered. Game 1 does neither.
- Multi-catch gives players a story: "I got three in one swing."

**What doesn't**

- Nothing about the run is saved. Level, points and upgrades die on refresh
  or a closed tab. Game 1 at least charges two levels. Here it's everything,
  with no joke attached.
- The best score argues with the shop.
- No share, no preview tags, and nothing on screen that says how far you got
  beyond a small "L3".
- The tab icon is a net, not a turtle. Small, but it breaks the family look.

**Top three asks**

1. Save level, points and upgrades, and offer "CONTINUE LEVEL N" on the title
   screen.
2. Make the saved best "highest level cleared" plus total points earned, so
   spending never hurts the record.
3. Make MENU ask first, or make it keep the run.

**Could not check:** whether the music invites a second session or a muted
tab.

### Senior developer, 5/10

**What works**

- The committed `call-me-the-hunter/js/` is byte-identical to a fresh build.
- The stick uses pointer capture and tracks its pointer id. Game 1 should
  copy this.
- Audio is only created after a gesture, and the music is synthesised, so
  there are no assets to go missing.

**What doesn't:** items 1 to 3, 5 and 7 under
[Things that look broken](#things-that-look-broken), the best-score problem,
and music that keeps playing, badly, in a hidden tab.

**Top three asks**

1. Block RESTART from the shop, or roll upgrades back with the score.
2. Reset the chasm when the level ends, and drive the ad's exit from game
   state, not a timer.
3. Record the best score only when a level is cleared or lost.

**Could not check:** audio after a phone call or screen lock on an iPhone.

**Build check:** `gleam build` compiles with no warnings. `diff` against the
committed `js/` is clean. `gleam format --check` fails. No tests, no CI.

### Founder, 3/10 as a step towards the card game

**What works**

- The first shop. Earn-then-spend between rounds is the nearest thing to a
  card-game mechanic in the repo.
- The hat. Documentation that lies about the code is my game's whole subject.
- "Direction is random. That's the emergency." That dry voice is the tone I
  want.
- The brief-to-build habit worked: one page in, one game out.

**What doesn't**

- "From-scratch rewrite, nothing carried over" (`NEXT-VERSION.md:3`). Two
  games in, we have zero shared code.
- The ad copy got less developer, not more. Twenty-four products, none about
  software. The roadmap stick didn't make the trip.
- The brief never mentions the card game. I let that through. That's on me.
- Still no cards, turns or hands.

**Top three asks**

1. Stop here. No new features for the hunter.
2. Add one line to every future brief: "How does this get us closer to the
   card game?" A blank answer means we don't build it.
3. Keep the hat joke and the shop shape, and write both into the card-idea
   list.

**Could not check:** whether a player can discover the hat joke, or only
someone reading the source.
