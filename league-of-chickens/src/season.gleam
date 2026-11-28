//// The season: a draft, six fixtures, and the World Dominance you're trying
//// to hold on to.
////
//// You start with nobody and pick three. After each fight the dead are gone
//// unless you pay Divinity to bring them back, there and then. Then the
//// market opens: five cards, each with its own price. Divinity carries over
//// all season.
////
//// Theme is data. The rules know builds, roles, cards and numbers. What they
//// are called on screen is the shell's business.

import fight.{
  type Fight, type Role, type Unit, Away, Boss, Flanker, Guard, Herald, Home,
  Plain, Ranged, Runt, Unit,
}
import gleam/int
import gleam/list
import gleam/result
import gleam/string
import rng

pub const fixtures = 6

pub const starting_dominance = 20

pub const starting_divinity = 5

/// Paid for completing a round, as long as the world is still yours. It
/// always covers the cheapest new unit in the market.
pub const round_bonus = 8

/// Free picks before the first fixture: the draft.
pub const draft_picks = 3

/// Cards on sale each round.
pub const market_size = 5

pub const max_level = 3

/// The player's side is columns 0 to 2.
pub const home_cols = 3

/// No man's land is columns 3 to 10. The other side is 11 to 13.
pub const gap_cols = 8

pub type Build {
  /// More health.
  Heavy
  /// More attack.
  Sharp
  /// More speed.
  Swift
}

pub type Soldier {
  Soldier(
    id: Int,
    build: Build,
    role: Role,
    level: Int,
    /// Told to stand its ground and let the enemy come.
    hold: Bool,
    col: Int,
    row: Int,
  )
}

pub type Card {
  Recruit(build: Build)
  Chisel(role: Role)
  LevelUp
}

pub type Stage {
  /// The fight is over. Bring back the dead, or don't.
  Raising
  /// The draft: pick one of the three cards, for nothing.
  Choosing
  /// You're buying a card that needs someone to use it on.
  Applying(card: Card)
  /// Place your side, buy from the market, start the fight.
  Ready
  /// The fight has started. There is no going back to Ready.
  Fighting
  Won
  Lost
}

pub type Run {
  Run(
    fixture: Int,
    dominance: Int,
    divinity: Int,
    seed: Int,
    /// Decides this round's paths through no man's land.
    ground: Int,
    next_id: Int,
    beaten: Int,
    /// Free draft picks still to take.
    picks: Int,
    /// How many of the dead have been brought back this round.
    raised: Int,
    stage: Stage,
    /// The draft hand while Choosing. Otherwise the cards left in the market.
    hand: List(Card),
    army: List(Soldier),
    /// Who died in the fight just finished.
    fallen: List(Soldier),
  )
}

// ---------------------------------------------------------------- Starting

/// A new season: nobody on your side, and three free picks to change that.
pub fn new_run(seed: Int) -> Run {
  let seed = rng.next(seed)
  let ground = rng.next(seed + 77)
  Run(
    fixture: 1,
    dominance: starting_dominance,
    divinity: starting_divinity,
    seed: seed,
    ground: ground,
    next_id: 1,
    beaten: 0,
    picks: draft_picks,
    raised: 0,
    stage: Choosing,
    hand: pool(1),
    army: [],
    fallen: [],
  )
}

// ------------------------------------------------------------------- Cards

/// The kinds of card in the deck before each fixture. One new kind joins
/// before fixtures 2, 3, 4 and 5.
pub fn pool(fixture: Int) -> List(Card) {
  let base = [Recruit(Heavy), Recruit(Sharp), Recruit(Swift)]
  let added = [
    #(2, Chisel(Guard)),
    #(3, Chisel(Ranged)),
    #(4, LevelUp),
    #(5, Chisel(Flanker)),
  ]
  list.append(
    base,
    list.filter_map(added, fn(entry) {
      case fixture >= entry.0 {
        True -> Ok(entry.1)
        False -> Error(Nil)
      }
    }),
  )
}

/// The card that joined the deck before this fixture, if one did.
pub fn new_card(fixture: Int) -> Result(Card, Nil) {
  let grew = list.length(pool(fixture)) > list.length(pool(fixture - 1))
  case fixture > 1 && grew {
    True -> list.last(pool(fixture))
    False -> Error(Nil)
  }
}

/// What a card costs in the market. Every card has its own price.
pub fn price(card: Card) -> Int {
  case card {
    Recruit(Swift) -> 7
    Recruit(Sharp) -> 8
    Recruit(Heavy) -> 8
    Chisel(Guard) -> 6
    Chisel(Ranged) -> 8
    Chisel(Flanker) -> 9
    Chisel(_) -> 8
    LevelUp -> 10
  }
}

fn nth(cards: List(Card), n: Int) -> Result(Card, Nil) {
  case n >= 0, list.drop(cards, n) {
    True, [card, ..] -> Ok(card)
    _, _ -> Error(Nil)
  }
}

fn without(cards: List(Card), card: Card) -> List(Card) {
  case cards {
    [] -> []
    [first, ..rest] if first == card -> rest
    [first, ..rest] -> [first, ..without(rest, card)]
  }
}

fn draws(seed: Int, from: List(Card), n: Int) -> #(List(Card), Int) {
  case n <= 0 {
    True -> #([], seed)
    False -> {
      let seed = rng.next(seed)
      let card =
        nth(from, rng.below(seed, list.length(from)))
        |> result.unwrap(Recruit(Swift))
      let #(rest, seed) = draws(seed, from, n - 1)
      #([card, ..rest], seed)
    }
  }
}

/// Stock the market: five cards. The first two are always different new
/// units, so there is always somebody to hire. A card that is new this round
/// is always there. The rest are drawn from the whole deck and can repeat. With nobody on your side, every card is a new
/// unit, because nothing else would be any use.
pub fn stock(seed: Int, fixture: Int, alone: Bool) -> #(List(Card), Int) {
  let recruits = pool(1)
  let all = case alone {
    True -> recruits
    False -> pool(fixture)
  }
  let s1 = rng.next(seed)
  let start = rng.below(s1, 3)
  let first = nth(recruits, start) |> result.unwrap(Recruit(Swift))
  let second =
    nth(recruits, { start + 1 + rng.below(s1 / 3, 2) } % 3)
    |> result.unwrap(Recruit(Sharp))
  // A card that has just joined the deck is always on sale that round.
  let fresh = case alone, new_card(fixture) {
    False, Ok(card) -> [card]
    _, _ -> []
  }
  let #(rest, seed) = draws(s1, all, market_size - 2 - list.length(fresh))
  #([first, second, ..list.append(fresh, rest)], seed)
}

fn occupied(army: List(Soldier), col: Int, row: Int) -> Bool {
  list.any(army, fn(s) { s.col == col && s.row == row })
}

/// The first empty square on the player's side, front column first, centre
/// rows first.
fn free_square(army: List(Soldier)) -> Result(#(Int, Int), Nil) {
  let squares =
    list.flat_map([2, 1, 0], fn(col) {
      list.map([3, 2, 4, 1, 5, 0, 6], fn(row) { #(col, row) })
    })
  list.find(squares, fn(sq) { !occupied(army, sq.0, sq.1) })
}

fn enlist(run: Run, build: Build) -> Result(Run, Nil) {
  use #(col, row) <- result.map(free_square(run.army))
  Run(
    ..run,
    next_id: run.next_id + 1,
    army: list.append(run.army, [
      Soldier(run.next_id, build, Plain, 1, False, col, row),
    ]),
  )
}

fn open_market(run: Run) -> Run {
  let #(hand, seed) = stock(run.seed, run.fixture, run.army == [])
  Run(..run, seed: seed, hand: hand, raised: 0, stage: Ready)
}

/// The draft: take one of the three for nothing. After the last pick the
/// market opens.
pub fn pick(run: Run, index: Int) -> Run {
  case run.stage, nth(run.hand, index) {
    Choosing, Ok(Recruit(build)) ->
      case enlist(run, build) {
        Error(Nil) -> run
        Ok(run) ->
          case run.picks > 1 {
            True -> Run(..run, picks: run.picks - 1)
            False -> open_market(Run(..run, picks: 0))
          }
      }
    _, _ -> run
  }
}

fn can_take(s: Soldier, card: Card) -> Bool {
  case card {
    Chisel(role) -> s.role != role
    LevelUp -> s.level < max_level
    Recruit(_) -> False
  }
}

/// Can you buy the card in this slot of the market right now?
pub fn can_buy(run: Run, index: Int) -> Bool {
  case run.stage, nth(run.hand, index) {
    Ready, Ok(card) ->
      run.divinity >= price(card)
      && case card {
        Recruit(_) -> result.is_ok(free_square(run.army))
        _ -> list.any(run.army, can_take(_, card))
      }
    _, _ -> False
  }
}

/// Buy a card from the market. A new unit joins straight away. Any other
/// card waits for you to choose who gets it, and you pay when you do.
pub fn buy(run: Run, index: Int) -> Run {
  case can_buy(run, index), nth(run.hand, index) {
    True, Ok(Recruit(build) as card) ->
      case enlist(run, build) {
        Error(Nil) -> run
        Ok(run) ->
          Run(
            ..run,
            divinity: run.divinity - price(card),
            hand: without(run.hand, card),
          )
      }
    True, Ok(card) -> Run(..run, stage: Applying(card))
    _, _ -> run
  }
}

/// Use the card you're buying on one of your units. This is when you pay.
pub fn apply(run: Run, id: Int) -> Run {
  case run.stage {
    Applying(card) ->
      case list.find(run.army, fn(s) { s.id == id && can_take(s, card) }) {
        Error(Nil) -> run
        Ok(_) ->
          Run(
            ..run,
            stage: Ready,
            divinity: run.divinity - price(card),
            hand: without(run.hand, card),
            army: list.map(run.army, fn(s) {
              case s.id == id, card {
                True, Chisel(role) -> Soldier(..s, role: role)
                True, LevelUp -> Soldier(..s, level: s.level + 1)
                _, _ -> s
              }
            }),
          )
      }
    _ -> run
  }
}

/// Changed your mind: the card goes back on the shelf, unpaid for.
pub fn put_back(run: Run) -> Run {
  case run.stage {
    Applying(_) -> Run(..run, stage: Ready)
    _ -> run
  }
}

fn placing(run: Run) -> Bool {
  case run.stage {
    Choosing | Applying(_) | Ready -> True
    _ -> False
  }
}

/// Move a unit to a square on the player's side. If someone is already
/// there, the two swap.
pub fn move(run: Run, id: Int, col: Int, row: Int) -> Run {
  let on_home_side = col >= 0 && col < home_cols && row >= 0 && row < fight.rows
  case list.find(run.army, fn(s) { s.id == id }) {
    Ok(mover) if on_home_side ->
      case placing(run) {
        False -> run
        True ->
          Run(
            ..run,
            army: list.map(run.army, fn(s) {
              case s.id == id, s.col == col && s.row == row {
                True, _ -> Soldier(..s, col: col, row: row)
                False, True -> Soldier(..s, col: mover.col, row: mover.row)
                False, False -> s
              }
            }),
          )
      }
    _ -> run
  }
}

/// Tell a unit to hold its ground, or to stop holding it. A unit that holds
/// never advances. It fights whatever comes into reach, and takes a little
/// less damage for being dug in.
pub fn toggle_hold(run: Run, id: Int) -> Run {
  case placing(run) {
    False -> run
    True ->
      Run(
        ..run,
        army: list.map(run.army, fn(s) {
          case s.id == id {
            True -> Soldier(..s, hold: !s.hold)
            False -> s
          }
        }),
      )
  }
}

// ------------------------------------------------------------ Resurrection

/// What this unit costs to bring back before any are raised: more if it has
/// been carved, and more for each level.
pub fn base_raise_cost(s: Soldier) -> Int {
  let carved = case s.role {
    Plain -> 0
    _ -> 2
  }
  4 + carved + 2 * { s.level - 1 }
}

/// What it costs to bring this unit back right now. The first one this round
/// is at the base price, the second at one and a half times, the third at
/// double, and so on. Halves round up.
pub fn raise_cost(run: Run, s: Soldier) -> Int {
  { base_raise_cost(s) * { 2 + run.raised } + 1 } / 2
}

/// Bring back one of the units who died in the fight just finished.
pub fn raise(run: Run, id: Int) -> Run {
  case run.stage, list.find(run.fallen, fn(s) { s.id == id }) {
    Raising, Ok(s) ->
      case
        run.divinity >= raise_cost(run, s),
        occupied(run.army, s.col, s.row)
      {
        False, _ -> run
        True, False -> raised(run, s, s)
        True, True ->
          case free_square(run.army) {
            Ok(#(col, row)) -> raised(run, s, Soldier(..s, col: col, row: row))
            Error(Nil) -> run
          }
      }
    _, _ -> run
  }
}

fn raised(run: Run, was: Soldier, now: Soldier) -> Run {
  Run(
    ..run,
    divinity: run.divinity - raise_cost(run, was),
    raised: run.raised + 1,
    army: list.append(run.army, [now]),
    fallen: list.filter(run.fallen, fn(f) { f.id != was.id }),
  )
}

/// Done with the dead. Anyone not brought back is gone for good, and the
/// market opens.
pub fn done_raising(run: Run) -> Run {
  case run.stage {
    Raising -> open_market(Run(..run, fallen: []))
    _ -> run
  }
}

// ------------------------------------------------------------------ Ground

const first_gap = 3

const last_gap = 10

/// One path from left to right, kept inside its own band of rows. `bendy`
/// out of 10 is how likely it is to step up or down at each column.
fn lane(
  seed: Int,
  low: Int,
  high: Int,
  bendy: Int,
  col: Int,
  row: Int,
  open: List(Int),
) -> #(List(Int), Int) {
  let open = [fight.cell(col, row), ..open]
  case col >= last_gap {
    True -> #(open, seed)
    False -> {
      let seed = rng.next(seed)
      case rng.below(seed, 10) < bendy && high > low {
        False -> lane(seed, low, high, bendy, col + 1, row, open)
        True -> {
          // A bend: open the square above or below as well, so the path
          // stays joined up, and carry on from there.
          let to = case row >= high, row <= low {
            True, _ -> row - 1
            False, True -> row + 1
            False, False ->
              case rng.below(seed / 10, 2) {
                0 -> row - 1
                _ -> row + 1
              }
          }
          lane(seed, low, high, bendy, col + 1, to, [
            fight.cell(col, to),
            ..open
          ])
        }
      }
    }
  }
}

fn lanes(seed: Int, bands: List(#(Int, Int, Int))) -> #(List(Int), Int) {
  list.fold(bands, #([], seed), fn(acc, band) {
    let seed = rng.next(acc.1)
    let start = band.0 + rng.below(seed, band.1 - band.0 + 1)
    lane(seed, band.0, band.1, band.2, first_gap, start, acc.0)
  })
}

/// A way between the paths: one column opened from the topmost path to the
/// bottommost, so a unit can change its mind halfway across.
fn crossing(open: List(Int), col: Int) -> List(Int) {
  let rows =
    list.filter([0, 1, 2, 3, 4, 5, 6], fn(row) {
      list.contains(open, fight.cell(col, row))
    })
  case rows, list.last(rows) {
    [top, ..], Ok(bottom) ->
      list.filter([0, 1, 2, 3, 4, 5, 6], fn(row) { row > top && row < bottom })
      |> list.map(fn(row) { fight.cell(col, row) })
    _, _ -> []
  }
}

/// The open squares of no man's land this round. There are six shapes:
///
/// 0. Two straight paths, along the top and bottom edges. A long way round.
/// 1. The two edge paths and a winding one through the middle.
/// 2. Two winding paths, one in each half.
/// 3. Two winding paths with a crossing between them.
/// 4. A two-square-wide road through the middle and one edge path.
/// 5. Three paths, with a crossing joining all three.
///
/// Every path keeps to its own band of rows, so no two share a square, and
/// each runs unbroken from one side to the other.
fn open_ground(ground: Int) -> List(Int) {
  let seed = rng.next(ground)
  let shape = rng.below(seed, 6)
  let seed = rng.next(seed)
  let edges = [#(0, 0, 0), #(6, 6, 0)]
  case shape {
    0 -> lanes(seed, edges).0
    1 -> lanes(seed, [#(2, 4, 4), ..edges]).0
    2 -> lanes(seed, [#(0, 2, 4), #(4, 6, 4)]).0
    3 -> {
      let #(open, seed) = lanes(seed, [#(0, 2, 4), #(4, 6, 4)])
      list.append(crossing(open, 4 + rng.below(seed, 6)), open)
    }
    4 -> {
      let edge = case rng.below(seed, 2) {
        0 -> #(0, 0, 0)
        _ -> #(6, 6, 0)
      }
      let road = case edge.0 {
        0 -> [#(3, 3, 0), #(4, 4, 0)]
        _ -> [#(2, 2, 0), #(3, 3, 0)]
      }
      lanes(seed, [edge, ..road]).0
    }
    _ -> {
      let #(open, seed) = lanes(seed, [#(0, 1, 3), #(3, 3, 0), #(5, 6, 3)])
      list.append(crossing(open, 4 + rng.below(seed, 6)), open)
    }
  }
}

/// The squares of no man's land nobody can stand on: everything in it that
/// isn't a path.
pub fn rough(ground: Int) -> List(Int) {
  let open = open_ground(ground)
  list.flat_map([3, 4, 5, 6, 7, 8, 9, 10], fn(col) {
    list.filter_map([0, 1, 2, 3, 4, 5, 6], fn(row) {
      let sq = fight.cell(col, row)
      case list.contains(open, sq) {
        True -> Error(Nil)
        False -> Ok(sq)
      }
    })
  })
}

// ------------------------------------------------------------------- Units

fn grown(base: Float, level: Int, per_level: Float) -> Float {
  base *. { 1.0 +. per_level *. int.to_float(level - 1) }
}

/// A soldier as it walks onto the grid. All the home side's numbers are here.
pub fn soldier_unit(s: Soldier) -> Unit {
  let #(hp, attack, stride, cooldown) = case s.build {
    Heavy -> #(120.0, 5.0, 0.8, 1.0)
    Sharp -> #(85.0, 7.0, 0.8, 1.0)
    Swift -> #(85.0, 5.0, 0.5, 0.8)
  }
  let #(hp, attack, stride, range) = case s.role {
    Guard -> #(hp *. 1.5, attack *. 0.7, stride, fight.melee)
    Ranged -> #(hp *. 0.7, attack *. 0.8, stride, 5.0)
    Flanker -> #(hp *. 0.8, attack *. 1.3, stride *. 0.6, fight.melee)
    _ -> #(hp, attack, stride, fight.melee)
  }
  let hp = grown(hp, s.level, 0.35)
  Unit(
    id: s.id,
    side: Home,
    role: s.role,
    level: s.level,
    col: s.col,
    row: s.row,
    hp: hp,
    max_hp: hp,
    attack: grown(attack, s.level, 0.35),
    cooldown: cooldown,
    stride: stride,
    range: range,
    wait: 0.4,
    step: 0.0,
    hold: s.hold,
    value: 0,
    toll: 0,
  )
}

/// Who turns up for each fixture: a role, a level, and how many of them.
pub fn flock(fixture: Int) -> List(#(Role, Int, Int)) {
  case fixture {
    1 -> [#(Plain, 1, 4)]
    2 -> [#(Plain, 1, 4), #(Runt, 1, 5)]
    3 -> [#(Boss, 1, 1), #(Plain, 1, 4)]
    4 -> [#(Plain, 2, 2), #(Plain, 1, 3), #(Runt, 1, 4), #(Herald, 1, 1)]
    5 -> [#(Plain, 2, 4), #(Runt, 2, 6), #(Herald, 2, 1)]
    _ -> [
      #(Boss, 2, 1),
      #(Plain, 3, 1),
      #(Plain, 2, 3),
      #(Runt, 2, 5),
      #(Herald, 2, 1),
    ]
  }
}

/// All the away side's numbers are here.
fn away_unit(id: Int, role: Role, level: Int, col: Int, row: Int) -> Unit {
  let #(hp, attack, cooldown, stride, value, toll) = case role {
    Runt -> #(16.0, 2.5, 0.6, 0.45, 1, 1)
    Herald -> #(70.0, 5.5, 1.0, 1.1, 5, 3)
    Boss -> #(300.0, 13.0, 1.3, 1.2, 15, 6)
    _ -> #(45.0, 4.5, 1.0, 0.9, 2, 2)
  }
  let hp = grown(hp, level, 0.35)
  Unit(
    id: id,
    side: Away,
    role: role,
    level: level,
    col: col,
    row: row,
    hp: hp,
    max_hp: hp,
    attack: grown(attack, level, 0.3),
    cooldown: cooldown,
    stride: stride,
    range: fight.melee,
    wait: 0.4,
    step: 0.0,
    hold: False,
    value: value,
    toll: toll,
  )
}

/// The away side lines up nearest column first, centre rows first, in the
/// order the flock lists them.
pub fn away_units(fixture: Int) -> List(Unit) {
  let members =
    list.flat_map(flock(fixture), fn(entry) {
      list.repeat(#(entry.0, entry.1), entry.2)
    })
  let squares =
    list.flat_map([11, 12, 13], fn(col) {
      list.map([3, 2, 4, 1, 5, 0, 6], fn(row) { #(col, row) })
    })
  list.zip(members, squares)
  |> list.index_map(fn(pair, i) {
    let #(#(role, level), #(col, row)) = pair
    away_unit(1000 + i, role, level, col, row)
  })
}

pub fn fight_units(run: Run) -> List(Unit) {
  list.append(list.map(run.army, soldier_unit), away_units(run.fixture))
}

// ------------------------------------------------------------------ Fights

/// Start the fight. From here the round can only go forwards: no more
/// placing, no more buying.
pub fn begin(run: Run) -> Run {
  case run.stage, run.army {
    Ready, [_, ..] -> Run(..run, stage: Fighting)
    _, _ -> run
  }
}

/// The fight for this round. Always the same fight for the same run, so a
/// page that is reloaded mid-fight starts it again from the first tick.
pub fn start_fight(run: Run) -> Fight {
  fight.new(fight_units(run), rough(run.ground), run.seed, run.divinity)
}

/// The final whistle. Every away unit left alive takes its toll. Your dead
/// are set aside, to be brought back or lost. Divinity comes with you, plus
/// a bonus for completing the round.
pub fn finish(run: Run, f: Fight) -> Run {
  case run.stage, f.outcome {
    Fighting, fight.Running -> run
    Fighting, outcome -> {
      let dominance = int.max(0, run.dominance - fight.toll(f))
      let beaten = case outcome {
        fight.HomeWon -> run.beaten + 1
        _ -> run.beaten
      }
      let alive = fn(s: Soldier) {
        list.any(f.units, fn(u) { u.side == Home && u.id == s.id })
      }
      let #(army, fallen) = list.partition(run.army, alive)
      let run =
        Run(
          ..run,
          dominance: dominance,
          beaten: beaten,
          divinity: f.divinity,
          army: army,
          fallen: fallen,
          hand: [],
          raised: 0,
        )
      case dominance <= 0, run.fixture >= fixtures {
        True, _ -> Run(..run, stage: Lost)
        False, True -> Run(..run, stage: Won)
        False, False -> {
          let seed = rng.next(f.seed)
          let run =
            Run(
              ..run,
              fixture: run.fixture + 1,
              divinity: run.divinity + round_bonus,
              seed: seed,
              ground: rng.next(seed + 77),
            )
          case fallen {
            [] -> open_market(run)
            _ -> Run(..run, stage: Raising)
          }
        }
      }
    }
    _, _ -> run
  }
}

// ------------------------------------------------------------------ Saving

fn build_code(b: Build) -> String {
  case b {
    Heavy -> "h"
    Sharp -> "s"
    Swift -> "w"
  }
}

fn build_from(code: String) -> Result(Build, Nil) {
  case code {
    "h" -> Ok(Heavy)
    "s" -> Ok(Sharp)
    "w" -> Ok(Swift)
    _ -> Error(Nil)
  }
}

fn role_code(r: Role) -> String {
  case r {
    Plain -> "p"
    Guard -> "g"
    Ranged -> "r"
    Flanker -> "f"
    Runt -> "u"
    Herald -> "e"
    Boss -> "b"
  }
}

fn role_from(code: String) -> Result(Role, Nil) {
  case code {
    "p" -> Ok(Plain)
    "g" -> Ok(Guard)
    "r" -> Ok(Ranged)
    "f" -> Ok(Flanker)
    _ -> Error(Nil)
  }
}

fn card_code(c: Card) -> String {
  case c {
    Recruit(b) -> "R" <> build_code(b)
    Chisel(r) -> "C" <> role_code(r)
    LevelUp -> "L"
  }
}

fn card_from(code: String) -> Result(Card, Nil) {
  case code {
    "L" -> Ok(LevelUp)
    "R" <> b -> result.map(build_from(b), Recruit)
    "C" <> r -> result.map(role_from(r), Chisel)
    _ -> Error(Nil)
  }
}

fn stage_code(s: Stage) -> String {
  case s {
    Raising -> "x"
    Choosing -> "c"
    Applying(card) -> "a" <> card_code(card)
    Ready -> "r"
    Fighting -> "f"
    Won -> "w"
    Lost -> "l"
  }
}

fn stage_from(code: String) -> Result(Stage, Nil) {
  case code {
    "x" -> Ok(Raising)
    "c" -> Ok(Choosing)
    "r" -> Ok(Ready)
    "f" -> Ok(Fighting)
    "w" -> Ok(Won)
    "l" -> Ok(Lost)
    "a" <> card -> result.map(card_from(card), Applying)
    _ -> Error(Nil)
  }
}

fn soldier_code(s: Soldier) -> String {
  string.join(
    [
      int.to_string(s.id),
      build_code(s.build),
      role_code(s.role),
      int.to_string(s.level),
      case s.hold {
        True -> "1"
        False -> "0"
      },
      int.to_string(s.col),
      int.to_string(s.row),
    ],
    ".",
  )
}

fn soldier_from(code: String) -> Result(Soldier, Nil) {
  case string.split(code, ".") {
    [id, build, role, level, hold, col, row] -> {
      use id <- result.try(int.parse(id))
      use build <- result.try(build_from(build))
      use role <- result.try(role_from(role))
      use level <- result.try(int.parse(level))
      use col <- result.try(int.parse(col))
      use row <- result.try(int.parse(row))
      let fits =
        col >= 0
        && col < home_cols
        && row >= 0
        && row < fight.rows
        && level >= 1
        && level <= max_level
      case fits {
        True -> Ok(Soldier(id, build, role, level, hold == "1", col, row))
        False -> Error(Nil)
      }
    }
    _ -> Error(Nil)
  }
}

/// A list saved as text. An empty list is an empty string.
fn many(
  text: String,
  read: fn(String) -> Result(a, Nil),
) -> Result(List(a), Nil) {
  case text {
    "" -> Ok([])
    _ -> list.try_map(string.split(text, ","), read)
  }
}

/// The whole run as one line of text, for the browser to keep.
pub fn encode(run: Run) -> String {
  string.join(
    [
      "3",
      int.to_string(run.fixture),
      int.to_string(run.dominance),
      int.to_string(run.divinity),
      int.to_string(run.seed),
      int.to_string(run.ground),
      int.to_string(run.next_id),
      int.to_string(run.beaten),
      int.to_string(run.picks),
      int.to_string(run.raised),
      stage_code(run.stage),
      string.join(list.map(run.hand, card_code), ","),
      string.join(list.map(run.army, soldier_code), ","),
      string.join(list.map(run.fallen, soldier_code), ","),
    ],
    ";",
  )
}

/// Read a saved run back. Anything that doesn't look right is refused, so a
/// damaged or older save starts a new season and never a broken one.
pub fn decode(text: String) -> Result(Run, Nil) {
  case string.split(text, ";") {
    [
      "3",
      fixture,
      dominance,
      divinity,
      seed,
      ground,
      next_id,
      beaten,
      picks,
      raised,
      stage,
      hand,
      army,
      fallen,
    ] -> {
      use fixture <- result.try(int.parse(fixture))
      use dominance <- result.try(int.parse(dominance))
      use divinity <- result.try(int.parse(divinity))
      use seed <- result.try(int.parse(seed))
      use ground <- result.try(int.parse(ground))
      use next_id <- result.try(int.parse(next_id))
      use beaten <- result.try(int.parse(beaten))
      use picks <- result.try(int.parse(picks))
      use raised <- result.try(int.parse(raised))
      use stage <- result.try(stage_from(stage))
      use hand <- result.try(many(hand, card_from))
      use army <- result.try(many(army, soldier_from))
      use fallen <- result.try(many(fallen, soldier_from))
      let hand_fits = case stage {
        Choosing -> list.length(hand) == 3 && picks >= 1
        _ -> True
      }
      let sane =
        fixture >= 1
        && fixture <= fixtures
        && dominance >= 0
        && dominance <= starting_dominance
        && divinity >= 0
        && raised >= 0
        && hand_fits
      case sane {
        True ->
          Ok(Run(
            fixture: fixture,
            dominance: dominance,
            divinity: divinity,
            seed: seed,
            ground: ground,
            next_id: next_id,
            beaten: beaten,
            picks: picks,
            raised: raised,
            stage: stage,
            hand: hand,
            army: army,
            fallen: fallen,
          ))
        False -> Error(Nil)
      }
    }
    _ -> Error(Nil)
  }
}

// ------------------------------------------------------------ For the shell

pub fn build_name(b: Build) -> String {
  case b {
    Heavy -> "heavy"
    Sharp -> "sharp"
    Swift -> "swift"
  }
}

pub fn stage_name(run: Run) -> String {
  case run.stage {
    Raising -> "raising"
    Choosing -> "choosing"
    Applying(_) -> "applying"
    Ready -> "ready"
    Fighting -> "fighting"
    Won -> "won"
    Lost -> "lost"
  }
}

/// A card as two plain words, e.g. #("recruit", "heavy"), #("chisel",
/// "guard") or #("level", "up").
pub fn card_words(c: Card) -> #(String, String) {
  case c {
    Recruit(b) -> #("recruit", build_name(b))
    Chisel(r) -> #("chisel", fight.role_name(r))
    LevelUp -> #("level", "up")
  }
}

/// Can this unit take the card you're buying?
pub fn fits(run: Run, id: Int) -> Bool {
  case run.stage {
    Applying(card) ->
      list.any(run.army, fn(s) { s.id == id && can_take(s, card) })
    _ -> False
  }
}
