//// The season: six fixtures, a hand of three cards before each one, and the
//// World Dominance you're trying to hold on to.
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

/// The first row of the player's half of the grid.
pub const home_row = 4

/// Fixtures 1 to 3 are Era 1. Fixtures 4 to 6 are Era 2.
pub fn era(fixture: Int) -> Int {
  case fixture <= 3 {
    True -> 1
    False -> 2
  }
}

/// A flock's level is how far into the season it is: 1, 1, 2, 2, 3, 3.
pub fn level(fixture: Int) -> Int {
  { fixture + 1 } / 2
}

pub fn is_boss(fixture: Int) -> Bool {
  fixture == 3 || fixture == 6
}

pub type Build {
  /// More health.
  Heavy
  /// More attack.
  Sharp
  /// More speed.
  Swift
}

pub type Soldier {
  Soldier(id: Int, build: Build, role: Role, col: Int, row: Int)
}

pub type Card {
  Recruit(build: Build)
  Chisel(role: Role)
}

pub type Stage {
  /// Pick one of the three cards.
  Choosing
  /// You took a chisel. Pick who gets carved.
  Carving(role: Role)
  /// Place your side and start the fight.
  Ready
  Won
  Lost
}

pub type Run {
  Run(
    fixture: Int,
    dominance: Int,
    seed: Int,
    next_id: Int,
    beaten: Int,
    stage: Stage,
    hand: List(Card),
    army: List(Soldier),
  )
}

// ---------------------------------------------------------------- Starting

pub fn new_run(seed: Int) -> Run {
  let seed = rng.next(seed)
  let #(hand, seed) = deal(seed, 1)
  Run(
    fixture: 1,
    dominance: starting_dominance,
    seed: seed,
    next_id: 4,
    beaten: 0,
    stage: Choosing,
    hand: hand,
    army: [
      Soldier(1, Heavy, Plain, 2, 4),
      Soldier(2, Sharp, Plain, 3, 4),
      Soldier(3, Swift, Plain, 1, 5),
    ],
  )
}

// ------------------------------------------------------------------- Cards

fn recruit_at(n: Int) -> Card {
  case n {
    0 -> Recruit(Heavy)
    1 -> Recruit(Sharp)
    _ -> Recruit(Swift)
  }
}

fn chisel_at(n: Int) -> Card {
  case n {
    0 -> Chisel(Guard)
    1 -> Chisel(Ranged)
    _ -> Chisel(Flanker)
  }
}

/// Deal three cards. Era 1 deals recruits only, never three the same. Era 2
/// adds chisels, and always deals at least one chisel and one recruit.
pub fn deal(seed: Int, fixture: Int) -> #(List(Card), Int) {
  let s1 = rng.next(seed)
  let s2 = rng.next(s1)
  let s3 = rng.next(s2)
  let a = rng.below(s1, 3)
  let b = rng.below(s2, 3)
  let c = rng.below(s3, 3)
  let hand = case era(fixture) {
    1 -> {
      let c = case a == b && b == c {
        True -> { c + 1 } % 3
        False -> c
      }
      [recruit_at(a), recruit_at(b), recruit_at(c)]
    }
    _ -> {
      // Slot one is a recruit, slot two a chisel, and slot three is either,
      // chosen so it never repeats a card already in the hand.
      let third = case rng.below(s3 / 3, 2) {
        0 -> recruit_at({ a + 1 + rng.below(s3, 2) } % 3)
        _ -> chisel_at({ b + 1 + rng.below(s3, 2) } % 3)
      }
      [recruit_at(a), chisel_at(b), third]
    }
  }
  #(hand, s3)
}

fn occupied(army: List(Soldier), col: Int, row: Int) -> Bool {
  list.any(army, fn(s) { s.col == col && s.row == row })
}

/// The first empty square on the player's half, front row first, centre out.
fn free_square(army: List(Soldier)) -> Result(#(Int, Int), Nil) {
  let squares =
    list.flat_map([4, 5, 6, 7], fn(row) {
      list.map([2, 3, 1, 4, 0, 5], fn(col) { #(col, row) })
    })
  list.find(squares, fn(sq) { !occupied(army, sq.0, sq.1) })
}

/// Take a card from the hand. A recruit joins straight away. A chisel waits
/// for you to choose who it carves.
pub fn pick(run: Run, index: Int) -> Run {
  case run.stage, list.drop(run.hand, index) {
    Choosing, [Recruit(build), ..] if index >= 0 ->
      case free_square(run.army) {
        Error(Nil) -> run
        Ok(#(col, row)) ->
          Run(
            ..run,
            stage: Ready,
            next_id: run.next_id + 1,
            army: list.append(run.army, [
              Soldier(run.next_id, build, Plain, col, row),
            ]),
          )
      }
    Choosing, [Chisel(role), ..] if index >= 0 ->
      Run(..run, stage: Carving(role))
    _, _ -> run
  }
}

/// Carve a soldier into the role on the chisel you picked.
pub fn carve(run: Run, id: Int) -> Run {
  case run.stage, list.any(run.army, fn(s) { s.id == id }) {
    Carving(role), True ->
      Run(
        ..run,
        stage: Ready,
        army: list.map(run.army, fn(s) {
          case s.id == id {
            True -> Soldier(..s, role: role)
            False -> s
          }
        }),
      )
    _, _ -> run
  }
}

/// Changed your mind about the chisel: put it back and choose again.
pub fn put_back(run: Run) -> Run {
  case run.stage {
    Carving(_) -> Run(..run, stage: Choosing)
    _ -> run
  }
}

/// Move a soldier to a square on the player's half. If someone is already
/// there, the two swap.
pub fn move(run: Run, id: Int, col: Int, row: Int) -> Run {
  let on_home_half =
    col >= 0 && col < fight.cols && row >= home_row && row < fight.rows
  let over = run.stage == Won || run.stage == Lost
  case list.find(run.army, fn(s) { s.id == id }) {
    Ok(mover) if on_home_half && !over ->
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
    _ -> run
  }
}

// ------------------------------------------------------------------- Units

fn centre(n: Int) -> Float {
  int.to_float(n) +. 0.5
}

/// A soldier as it walks onto the grid. All the home side's numbers are here.
pub fn soldier_unit(s: Soldier) -> Unit {
  let #(hp, attack, speed, cooldown) = case s.build {
    Heavy -> #(120.0, 5.0, 1.2, 1.0)
    Sharp -> #(85.0, 7.0, 1.2, 1.0)
    Swift -> #(85.0, 5.0, 1.8, 0.8)
  }
  let #(hp, attack, speed, range) = case s.role {
    Guard -> #(hp *. 1.5, attack *. 0.7, speed, 0.9)
    Ranged -> #(hp *. 0.7, attack *. 0.9, speed, 3.2)
    Flanker -> #(hp *. 0.8, attack *. 1.3, speed *. 1.6, 0.9)
    _ -> #(hp, attack, speed, 0.9)
  }
  Unit(
    id: s.id,
    side: Home,
    role: s.role,
    x: centre(s.col),
    y: centre(s.row),
    hp: hp,
    max_hp: hp,
    attack: attack,
    cooldown: cooldown,
    speed: speed,
    range: range,
    wait: 0.4,
    value: 0,
    toll: 0,
  )
}

/// Who turns up for each fixture: a role and how many of them.
pub fn flock(fixture: Int) -> List(#(Role, Int)) {
  case fixture {
    1 -> [#(Plain, 5)]
    2 -> [#(Plain, 9)]
    3 -> [#(Boss, 1), #(Plain, 5)]
    4 -> [#(Plain, 3), #(Runt, 10)]
    5 -> [#(Plain, 5), #(Runt, 5), #(Herald, 1)]
    _ -> [#(Boss, 1), #(Plain, 3), #(Runt, 4), #(Herald, 1)]
  }
}

/// All the away side's numbers are here. Health and attack grow by 12% a
/// fixture.
fn away_unit(id: Int, role: Role, fixture: Int, col: Int, row: Int) -> Unit {
  let grow = 1.0 +. 0.12 *. int.to_float(fixture - 1)
  let #(hp, attack, cooldown, speed, value, toll) = case role {
    Runt -> #(16.0, 2.5, 0.6, 2.2, 1, 1)
    Herald -> #(70.0, 5.5, 1.0, 0.9, 5, 3)
    Boss -> #(300.0, 13.0, 1.3, 0.8, 15, 6)
    _ -> #(45.0, 4.5, 1.0, 1.1, 2, 2)
  }
  Unit(
    id: id,
    side: Away,
    role: role,
    x: centre(col),
    y: centre(row),
    hp: hp *. grow,
    max_hp: hp *. grow,
    attack: attack *. grow,
    cooldown: cooldown,
    speed: speed,
    range: 0.9,
    wait: 0.4,
    value: value,
    toll: toll,
  )
}

/// The away side lines up front row first, centre out: the big ones in
/// front, then the runts, with the heralds at the back.
pub fn away_units(fixture: Int) -> List(Unit) {
  let roles =
    list.flat_map(flock(fixture), fn(entry) { list.repeat(entry.0, entry.1) })
  let squares =
    list.flat_map([2, 1, 0], fn(row) {
      list.map([2, 3, 1, 4, 0, 5], fn(col) { #(col, row) })
    })
  list.zip(roles, squares)
  |> list.index_map(fn(pair, i) {
    let #(role, #(col, row)) = pair
    away_unit(1000 + i, role, fixture, col, row)
  })
}

pub fn fight_units(run: Run) -> List(Unit) {
  list.append(list.map(run.army, soldier_unit), away_units(run.fixture))
}

// ------------------------------------------------------------------ Fights

pub fn start_fight(run: Run) -> Fight {
  fight.new(fight_units(run), run.seed, level(run.fixture))
}

/// The final whistle. Every away unit left alive takes its toll, unspent
/// Divinity drains away, and the next fixture's cards are dealt.
pub fn finish(run: Run, f: Fight) -> Run {
  case run.stage, f.outcome {
    Ready, fight.Running -> run
    Ready, outcome -> {
      let dominance = int.max(0, run.dominance - fight.toll(f))
      let beaten = case outcome {
        fight.HomeWon -> run.beaten + 1
        _ -> run.beaten
      }
      let run = Run(..run, dominance: dominance, beaten: beaten)
      case dominance <= 0, run.fixture >= fixtures {
        True, _ -> Run(..run, stage: Lost)
        False, True -> Run(..run, stage: Won)
        False, False -> {
          let #(hand, seed) = deal(rng.next(f.seed), run.fixture + 1)
          Run(
            ..run,
            fixture: run.fixture + 1,
            seed: seed,
            stage: Choosing,
            hand: hand,
          )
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

fn stage_code(s: Stage) -> String {
  case s {
    Choosing -> "c"
    Carving(role) -> "k" <> role_code(role)
    Ready -> "r"
    Won -> "w"
    Lost -> "l"
  }
}

fn stage_from(code: String) -> Result(Stage, Nil) {
  case code {
    "c" -> Ok(Choosing)
    "r" -> Ok(Ready)
    "w" -> Ok(Won)
    "l" -> Ok(Lost)
    "k" <> role -> result.map(role_from(role), Carving)
    _ -> Error(Nil)
  }
}

fn card_code(c: Card) -> String {
  case c {
    Recruit(b) -> "R" <> build_code(b)
    Chisel(r) -> "C" <> role_code(r)
  }
}

fn card_from(code: String) -> Result(Card, Nil) {
  case code {
    "R" <> b -> result.map(build_from(b), Recruit)
    "C" <> r -> result.map(role_from(r), Chisel)
    _ -> Error(Nil)
  }
}

fn soldier_code(s: Soldier) -> String {
  string.join(
    [
      int.to_string(s.id),
      build_code(s.build),
      role_code(s.role),
      int.to_string(s.col),
      int.to_string(s.row),
    ],
    ".",
  )
}

fn soldier_from(code: String) -> Result(Soldier, Nil) {
  case string.split(code, ".") {
    [id, build, role, col, row] -> {
      use id <- result.try(int.parse(id))
      use build <- result.try(build_from(build))
      use role <- result.try(role_from(role))
      use col <- result.try(int.parse(col))
      use row <- result.try(int.parse(row))
      let fits =
        col >= 0 && col < fight.cols && row >= home_row && row < fight.rows
      case fits {
        True -> Ok(Soldier(id, build, role, col, row))
        False -> Error(Nil)
      }
    }
    _ -> Error(Nil)
  }
}

/// The whole run as one line of text, for the browser to keep.
pub fn encode(run: Run) -> String {
  string.join(
    [
      "1",
      int.to_string(run.fixture),
      int.to_string(run.dominance),
      int.to_string(run.seed),
      int.to_string(run.next_id),
      int.to_string(run.beaten),
      stage_code(run.stage),
      string.join(list.map(run.hand, card_code), ","),
      string.join(list.map(run.army, soldier_code), ","),
    ],
    ";",
  )
}

/// Read a saved run back. Anything that doesn't look right is refused, so a
/// damaged save starts a new season and never a broken one.
pub fn decode(text: String) -> Result(Run, Nil) {
  case string.split(text, ";") {
    ["1", fixture, dominance, seed, next_id, beaten, stage, hand, army] -> {
      use fixture <- result.try(int.parse(fixture))
      use dominance <- result.try(int.parse(dominance))
      use seed <- result.try(int.parse(seed))
      use next_id <- result.try(int.parse(next_id))
      use beaten <- result.try(int.parse(beaten))
      use stage <- result.try(stage_from(stage))
      use hand <- result.try(list.try_map(string.split(hand, ","), card_from))
      use army <- result.try(list.try_map(string.split(army, ","), soldier_from))
      let sane =
        fixture >= 1
        && fixture <= fixtures
        && dominance >= 0
        && dominance <= starting_dominance
        && list.length(hand) == 3
      case sane {
        True ->
          Ok(Run(
            fixture: fixture,
            dominance: dominance,
            seed: seed,
            next_id: next_id,
            beaten: beaten,
            stage: stage,
            hand: hand,
            army: army,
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
    Choosing -> "choosing"
    Carving(_) -> "carving"
    Ready -> "ready"
    Won -> "won"
    Lost -> "lost"
  }
}

/// A card as two plain words, e.g. #("recruit", "heavy") or
/// #("chisel", "guard").
pub fn card_words(c: Card) -> #(String, String) {
  case c {
    Recruit(b) -> #("recruit", build_name(b))
    Chisel(r) -> #("chisel", fight.role_name(r))
  }
}
