# The red team

Five people who each want something different from these games. They review
every finished game once, and every new idea before much gets built. Their job
is to disagree with us, and with each other, while it's still cheap to listen.

## Who they are

| Seat | What they care about | The question they keep asking |
| --- | --- | --- |
| **Game player** | Playability and enjoyment | "Is this fun in the first 30 seconds, and still fun after 10 minutes?" |
| **Investor** | Getting their money back | "Who pays, how much, and when?" |
| **CMO** | Player retention | "Why would anyone come back tomorrow, or tell a friend?" |
| **Senior developer** | A stable build | "What breaks, and how would we even know?" |
| **Founder** | The final goal: a card game about a software developer's day-to-day woes | "This is not the game I envisioned. Does it get us closer or further away?" |

## How they work

- Each seat reviews on its own, without seeing the others' notes first. The
  disagreements are the useful part, so nobody smooths them over.
- Every point is tied to something real: a line in a doc, a file, a rule in
  the game. No vague worries.
- Each seat gives a one-line verdict, what works, what doesn't, their top
  three asks and a score out of 10.
- They say what they would cut, not only what they would add.
- They say plainly what they could not check. Reading the code is not the
  same as playing the game.

## Where the feedback lives

- `docs/game-N-feedback-final.md` is the review of game N once it's built.
- `docs/game-N-feedback-L.md` is feedback loop L on game N while it's still
  an idea or in progress.

| Game | Folder | Feedback |
| --- | --- | --- |
| 1. Just finger it | `just-finger-it/`, `src/` | `game-1-feedback-final.md` |
| 2. Call me the hunter | `call-me-the-hunter/` | `game-2-feedback-final.md` |
| 3. Stone men vs the League of Chickens | `league-of-chickens/` (first build), plan in `game-3.md` | `game-3-feedback-1.md`, `game-3-feedback-2.md` |
