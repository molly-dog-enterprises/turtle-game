# Game 1, Just finger it: red team review (final)

Reviewed 28 November 2026 by the five seats in [red-team.md](red-team.md).
Each seat reviewed alone and none saw the others' notes.

**How far to trust this.** Every seat read the code and the docs. Nobody
played the game. The senior developer also ran a real build. The bugs below
are worked out from the source and have not been seen in a browser. Line
numbers are the reviewers' own, from the code as it stood at commit `4fe1838`.

## The scores

| Seat | Score | Verdict |
| --- | --- | --- |
| Game player | 6/10 | A good ten-second joke that's fun for about a minute, then hits a wall at level 10 and has nothing new after level 12. |
| Investor | 3/10 | A cheap, funny calling card that earns nothing and has no way to earn anything. Fine, as long as nobody pretends otherwise. |
| CMO | 4/10 | A good joke with a strong first minute, but tomorrow's visitor is greeted like a stranger. |
| Senior developer | 6/10 | The rules are tidy and the deployed code matches the source, but nothing would tell us if it broke. |
| Founder | 3/10 | A funny turtle-chasing game that is not my card game, but its best jokes are already developer jokes, and nobody has noticed. |

## Where they agree

- **The ads are the best thing in it.** Four of five seats named the ad copy
  as the asset worth keeping. "AI-Powered Stick: It's a stick. With a
  roadmap." was quoted twice.
- **The refresh penalty is a great rule.** Refreshing costs you two levels
  (`src/turtle_game.gleam:249-253`). The CMO calls it a rule worth telling
  people about. The founder calls it the most "developer's day" thing in the
  repo.
- **The page is a dead end.** No link back to the landing page or to game 2,
  no way to share a result (CMO, investor).
- **The Gleam rules and the thin shell are a good split** (developer,
  investor, founder).

## Where they disagree

- **Fix it or leave it?** The player and the developer each have three fixes
  they want. The founder says: "Leave the game alone. Don't spend another
  hour on it."
- **The name.** The CMO thinks it "earns a snigger and costs us shares". The
  investor thinks it will be blocked by app stores, schools and ad networks.
  Nobody else raised it.
- **Counting visitors.** The investor wants a privacy-friendly visitor count
  before spending more. No other seat asked for one, and the game's lack of
  any tracking is something two seats checked and liked.

## Things that look broken

From the senior developer and the game player. All from reading the code.

1. **A fullscreen ad can hide the level-clear and game-over screens.** Ads
   are checked before catches (`src/turtle_game.gleam:500`), so catching a
   turtle hiding behind an ad flashes that ad in the same tick the level
   ends. The tick then stops, so the flash never clears. The flashing ad sits
   above the overlay (`just-finger-it/style.css:123` against `:257`). You
   can't see your score or the Restart button until you press again.
2. **A second finger breaks the chase.** Pointers aren't tracked by id
   (`just-finger-it/app.js:113-128`). A second touch resets the head start.
3. **On a mouse, a fullscreen ad at level 10+ ends your attempt.** You have
   to let go to click Skip, and letting go resets the head start
   (`src/turtle_game.gleam:188-190`). That's losing to a dice roll.
4. **The README build steps for game 1 leave 20 `.erl` files** in the folder
   that gets committed. Game 2's steps delete them. Game 1's don't.
5. **One thrown error freezes the game for good**, because the next frame is
   only requested at the end of the current one (`just-finger-it/app.js:335`).
6. **Suspected:** ads are spoken from the frame loop, not from a tap, so
   iPhones may stay silent.

## Seat by seat

### Game player, 6/10

**What works**

- I'm playing within one press. Level 1 is one turtle and about ten seconds
  of chasing, so I win first time.
- The ads joke lands early. The first ad is at level 2, and the ✕ that spawns
  another ad is funny.
- Losing is cheap. I retry the same level on the next press.
- Golden turtles matter. +3 seconds on a 4-second clock is worth the risk.

**What doesn't**

- Every level opens with 2 seconds where I'm not allowed to play. By level 10
  that's half of a 4-second clock, leaving 2 seconds to catch 5 turtles.
- Brushing an ad blinds me for a full second while the clock runs.
- Catching a turtle gives me nothing. It just disappears. The only sound in
  the game is the ad voice.
- Everything is capped by level 12. After that it's one level on repeat.

**Top three asks**

1. Stop the level clock during the head start, or shorten the head start as
   levels rise.
2. Don't reset the head start when I lift to skip a fullscreen ad.
3. Give the catch a sound and a pop. It's the only thing I do.

**Could not check:** whether a second finger can hit Skip on a phone, and
whether 6 turtles in 2 seconds is possible at all.

### Investor, 3/10

**What works**

- It cost almost nothing. Three commits on 31 October, and free hosting.
- The facts hold up. The only things stored are a best score and a level, in
  the player's own browser. No trackers, no outside scripts, no payments.
- The joke ads are the one asset worth owning.

**What doesn't**

- Nobody pays, ever. No price, no tip jar, no "tell me when the next one is
  out".
- I can't tell if one person or ten thousand played it.
- The source is public with no licence file. It's unclear what anyone may do
  with the code or the jokes.

**Top three asks**

1. Add a privacy-friendly visitor count, so we know whether there's an
   audience before spending more.
2. Put a "more games" link and one way to follow along on the game-over
   screen.
3. Add a licence file, and decide whether the ad jokes are open or ours.

**Could not check:** how many people have played, or for how long.

### CMO, 4/10

**What works**

- The ads are the thing people will repeat to a friend.
- Best score survives between visits, and losing keeps your level, so one
  more go is always one tap away.

**What doesn't**

- The level lives in sessionStorage (`just-finger-it/app.js:48-51`). Close
  the tab and it's gone. Tomorrow you start at level 1.
- The best score isn't shown when you arrive. You see it only after clearing
  a level or dying.
- Best score is a muddled trophy. Score resets on every death, so it mostly
  measures your last unbroken streak. "I reached level 9" is the brag, and we
  don't save it.
- No share button, no preview image, no link back to the other games.

**Top three asks**

1. Save the best level reached and show "Best: level N, score N" on the
   intro screen.
2. Add a "Copy my result" line to the game-over screen: level, score, and
   the last ad that got in the way.
3. Add a link back to Turtle Games, and decide whether this is a name people
   can send to their mum or their work chat.

**Could not check:** whether the voice ads charm or irritate on a real phone.
There is no mute.

### Senior developer, 6/10

**What works**

- The committed `just-finger-it/js/` is byte-identical to a fresh build of
  `src/`. No drift today.
- All the rules sit in one Gleam file with a small API. The shell only draws.
- Storage and speech are wrapped in try/catch, so private browsing won't kill
  the page.
- The frame step is clamped to 50ms, so a backgrounded tab doesn't eat the
  clock.

**What doesn't:** the six items under [Things that look broken](#things-that-look-broken),
plus no tests, no CI and no pinned compiler. The build is whatever is on the
laptop that day.

**Top three asks**

1. Clear ads when the level ends, or put the overlay above the flashing ad.
2. Track one pointer by id and ignore the rest.
3. Fix the README steps, then put them in one script that both games use.

**Could not check:** anything on a real phone, and whether a returning player
gets a new `app.js` with a cached old `.mjs` after a deploy.

**Build check:** Gleam 1.19.2. `gleam build` compiles with no warnings. Every
committed `.mjs` matches a fresh build. `gleam format --check` fails, which
shows nothing is checking.

### Founder, 3/10 as a step towards the card game

**What works**

- The refresh penalty. Every developer has lost work to a refresh. That is a
  card waiting to be written.
- Some ad copy is already about my subject: "AI-Powered Stick: It's a stick.
  With a roadmap." and "USB Pet Rock Pro: Now with a subscription."
- The interstitial that freezes the game until you're allowed to skip is an
  interruption mechanic. A developer's day is interruptions.

**What doesn't**

- There is not one card, deck, hand or turn in it. Nothing about how it plays
  carries over.
- The developer jokes are accidents. Twelve of the fourteen products are
  teabags and socks.
- The product list is locked inside the rules file
  (`src/turtle_game.gleam:353`), so the one reusable asset can't be reused.
- The file header says "The Vue shell" (`src/turtle_game.gleam:3`) while the
  README says no framework. It's exactly the woe I want to make a game about,
  and we're living it instead.

**Top three asks**

1. Leave the game alone.
2. Lift the product list out into something every game can share.
3. Write down which jokes landed (the refresh penalty, the roadmap stick, the
   forced ad) as the first entries in a card-idea list.

**Could not check:** whether the refresh penalty reads as a joke or just
annoys.
