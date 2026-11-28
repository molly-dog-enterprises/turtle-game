import fight.{Away, Fight, Home, Plain, Tap, Unit}
import gleam/float
import gleam/list
import gleeunit
import season.{Carving, Chisel, Choosing, Ready, Recruit}

pub fn main() {
  gleeunit.main()
}

fn unit(id: Int, side: fight.Side, x: Float, y: Float) -> fight.Unit {
  Unit(
    id: id,
    side: side,
    role: Plain,
    x: x,
    y: y,
    hp: 100.0,
    max_hp: 100.0,
    attack: 10.0,
    cooldown: 1.0,
    speed: 1.0,
    range: 0.9,
    wait: 0.0,
    value: 2,
    toll: 2,
  )
}

fn duel() -> List(fight.Unit) {
  [unit(1, Home, 2.5, 4.5), unit(2, Away, 2.5, 3.8)]
}

fn range(from: Int, to: Int) -> List(Int) {
  case from > to {
    True -> []
    False -> [from, ..range(from + 1, to)]
  }
}

fn steps(f: fight.Fight, n: Int) -> fight.Fight {
  case n <= 0 {
    True -> f
    False -> steps(fight.step(f), n - 1)
  }
}

// ------------------------------------------------------------------ Fight

pub fn every_fixture_ends_inside_the_limit_test() {
  list.each(range(1, season.fixtures), fn(fixture) {
    let run = season.Run(..season.new_run(7), fixture: fixture)
    let f = fight.replay(season.fight_units(run), 99, 1, [])
    assert f.outcome != fight.Running
    assert f.tick <= fight.max_ticks
  })
}

pub fn two_units_that_cannot_hurt_each_other_time_out_test() {
  let harmless = fn(u) { Unit(..u, attack: 0.0) }
  let f = fight.replay(list.map(duel(), harmless), 1, 1, [])
  assert f.outcome == fight.TimeUp
  assert f.tick == fight.max_ticks
  assert fight.toll(f) == 2
}

pub fn same_seed_same_fight_test() {
  let units = season.fight_units(season.new_run(3))
  assert fight.replay(units, 42, 1, []) == fight.replay(units, 42, 1, [])
}

pub fn a_different_seed_gives_a_different_fight_test() {
  let units = season.fight_units(season.new_run(3))
  assert fight.replay(units, 42, 1, []) != fight.replay(units, 43, 1, [])
}

pub fn replay_matches_the_live_fight_test() {
  let units = season.fight_units(season.new_run(3))
  // Played live: step, tap on tick 12, step to the end.
  let live =
    fight.new(units, 42, 1)
    |> steps(12)
    |> fight.empower(2, 3)
    |> steps(fight.max_ticks)
  let replayed = fight.replay(units, 42, 1, [Tap(12, 2, 3)])
  assert live == replayed
  assert replayed.empowers == 1
}

pub fn empower_costs_five_then_eight_then_eleven_test() {
  let f = Fight(..fight.new(duel(), 1, 1), divinity: 100)
  assert fight.cost(f) == 5
  let f = fight.empower(f, 0, 0)
  assert f.divinity == 95
  assert fight.cost(f) == 8
  let f = fight.empower(f, 5, 7)
  assert f.divinity == 87
  assert fight.cost(f) == 11
}

pub fn you_start_with_enough_for_exactly_one_empower_test() {
  let f = fight.new(duel(), 1, 1)
  assert fight.can_empower(f, 2, 4)
  let f = fight.empower(f, 2, 4)
  assert f.divinity == 0
  assert !fight.can_empower(f, 5, 0)
  assert fight.empower(f, 5, 0) == f
}

pub fn a_blessed_square_cannot_be_blessed_again_test() {
  let f = Fight(..fight.new(duel(), 1, 1), divinity: 100)
  let f = fight.empower(f, 2, 4)
  assert fight.blessed(f, 3, 5)
  assert !fight.blessed(f, 4, 4)
  assert !fight.can_empower(f, 2, 4)
  assert fight.empower(f, 3, 5) == f
  // A patch next door is fine: it overlaps, but its centre is fresh ground.
  assert fight.can_empower(f, 4, 4)
}

pub fn a_blessing_wears_off_after_four_seconds_test() {
  let harmless = fn(u) { Unit(..u, attack: 0.0) }
  let f = fight.new(list.map(duel(), harmless), 1, 1) |> fight.empower(2, 4)
  assert fight.blessed(steps(f, fight.patch_ticks - 1), 2, 4)
  assert !fight.blessed(steps(f, fight.patch_ticks), 2, 4)
}

pub fn taps_off_the_grid_do_nothing_test() {
  let f = fight.new(duel(), 1, 1)
  assert fight.empower(f, -1, 0) == f
  assert fight.empower(f, fight.cols, 0) == f
  assert fight.empower(f, 0, fight.rows) == f
}

fn hp_of(f: fight.Fight, id: Int) -> Float {
  case list.find(f.units, fn(u) { u.id == id }) {
    Ok(u) -> u.hp
    Error(Nil) -> 0.0
  }
}

pub fn blessed_ground_halves_damage_taken_and_raises_damage_dealt_test() {
  let plain = fight.new(duel(), 5, 1) |> steps(1)
  let blessed = fight.new(duel(), 5, 1) |> fight.empower(2, 4) |> steps(1)
  let taken = 100.0 -. hp_of(plain, 1)
  let dealt = 100.0 -. hp_of(plain, 2)
  assert taken >. 0.0
  assert float.loosely_equals(100.0 -. hp_of(blessed, 1), taken *. 0.5, 0.0001)
  assert float.loosely_equals(100.0 -. hp_of(blessed, 2), dealt *. 1.5, 0.0001)
}

pub fn a_kill_pays_value_times_level_test() {
  let weak = [unit(1, Home, 2.5, 4.5), Unit(..unit(2, Away, 2.5, 3.8), hp: 1.0)]
  let f = fight.replay(weak, 1, 3, [])
  assert f.outcome == fight.HomeWon
  assert f.earned == 6
  assert f.divinity == fight.opening_divinity + 6
  assert fight.toll(f) == 0
}

pub fn losing_your_own_units_pays_nothing_test() {
  let weak = [Unit(..unit(1, Home, 2.5, 4.5), hp: 1.0), unit(2, Away, 2.5, 3.8)]
  let f = fight.replay(weak, 1, 3, [])
  assert f.outcome == fight.AwayWon
  assert f.earned == 0
  assert fight.toll(f) == 2
}

// ----------------------------------------------------------------- Season

pub fn a_new_run_starts_at_fixture_one_choosing_a_card_test() {
  let run = season.new_run(11)
  assert run.fixture == 1
  assert run.dominance == season.starting_dominance
  assert run.stage == Choosing
  assert list.length(run.hand) == 3
  assert list.length(run.army) == 3
}

pub fn era_one_deals_recruits_and_never_three_the_same_test() {
  list.each(range(1, 300), fn(seed) {
    let #(hand, _) = season.deal(seed, 2)
    assert list.all(hand, fn(c) {
      case c {
        Recruit(_) -> True
        Chisel(_) -> False
      }
    })
    assert list.length(list.unique(hand)) > 1
  })
}

pub fn era_two_always_deals_a_chisel_and_a_recruit_and_no_repeats_test() {
  list.each(range(1, 300), fn(seed) {
    let #(hand, _) = season.deal(seed, 5)
    let chisels =
      list.count(hand, fn(c) {
        case c {
          Chisel(_) -> True
          Recruit(_) -> False
        }
      })
    assert chisels >= 1
    assert chisels <= 2
    assert list.length(list.unique(hand)) == 3
  })
}

pub fn picking_a_recruit_adds_a_soldier_on_an_empty_square_test() {
  let run = season.new_run(11) |> season.pick(0)
  assert run.stage == Ready
  assert list.length(run.army) == 4
  let squares = list.map(run.army, fn(s) { #(s.col, s.row) })
  assert list.length(list.unique(squares)) == 4
  // The hand is spent: a second pick does nothing.
  assert season.pick(run, 1) == run
}

pub fn a_chisel_waits_for_a_soldier_then_carves_it_test() {
  let run =
    season.Run(..season.new_run(11), hand: [
      Chisel(fight.Guard),
      Recruit(season.Heavy),
      Recruit(season.Swift),
    ])
  let run = season.pick(run, 0)
  assert run.stage == Carving(fight.Guard)
  assert season.put_back(run).stage == Choosing
  // Carving nobody is not a choice.
  assert season.carve(run, 999) == run
  let run = season.carve(run, 2)
  assert run.stage == Ready
  let assert Ok(carved) = list.find(run.army, fn(s) { s.id == 2 })
  assert carved.role == fight.Guard
  assert list.length(run.army) == 3
}

pub fn moving_onto_a_friend_swaps_places_test() {
  let run = season.new_run(11) |> season.move(1, 3, 4)
  let assert Ok(one) = list.find(run.army, fn(s) { s.id == 1 })
  let assert Ok(two) = list.find(run.army, fn(s) { s.id == 2 })
  assert #(one.col, one.row) == #(3, 4)
  assert #(two.col, two.row) == #(2, 4)
}

pub fn you_cannot_place_a_soldier_on_the_away_half_test() {
  let run = season.new_run(11)
  assert season.move(run, 1, 2, 3) == run
  assert season.move(run, 1, 6, 5) == run
}

fn fought(run: season.Run) -> season.Run {
  let run = season.pick(run, 0)
  let run = case run.stage {
    Carving(_) -> season.carve(run, 1)
    _ -> run
  }
  season.finish(run, fight.replay(season.fight_units(run), run.seed, 1, []))
}

pub fn a_finished_fixture_takes_its_toll_and_deals_the_next_hand_test() {
  let before = season.pick(season.new_run(11), 0)
  let f = season.start_fight(before) |> steps(fight.max_ticks)
  let after = season.finish(before, f)
  assert after.dominance == before.dominance - fight.toll(f)
  assert after.fixture == 2
  assert after.stage == Choosing
  assert list.length(after.hand) == 3
}

pub fn a_fight_still_running_cannot_be_finished_test() {
  let run = season.pick(season.new_run(11), 0)
  assert season.finish(run, season.start_fight(run)) == run
}

pub fn a_season_always_ends_won_or_lost_test() {
  list.each(range(1, 20), fn(seed) {
    let end =
      list.fold(range(1, 6), season.new_run(seed), fn(r, _) { fought(r) })
    assert end.stage == season.Won || end.stage == season.Lost
    assert end.dominance >= 0
  })
}

pub fn dominance_at_zero_loses_the_season_test() {
  let run = season.Run(..season.pick(season.new_run(11), 0), dominance: 1)
  let helpless =
    list.map(season.fight_units(run), fn(u) {
      case u.side {
        Home -> Unit(..u, hp: 1.0, attack: 0.0)
        Away -> u
      }
    })
  let after = season.finish(run, fight.replay(helpless, 1, 1, []))
  assert after.dominance == 0
  assert after.stage == season.Lost
}

pub fn a_run_survives_being_saved_and_loaded_test() {
  list.each(range(1, 20), fn(seed) {
    let run = fought(fought(fought(fought(season.new_run(seed)))))
    assert season.decode(season.encode(run)) == Ok(run)
  })
  let carving =
    season.Run(..season.new_run(5), stage: Carving(fight.Flanker), hand: [
      Chisel(fight.Flanker),
      Chisel(fight.Ranged),
      Recruit(season.Sharp),
    ])
  assert season.decode(season.encode(carving)) == Ok(carving)
}

pub fn a_damaged_save_is_refused_test() {
  assert season.decode("") == Error(Nil)
  assert season.decode("nonsense") == Error(Nil)
  assert season.decode("1;9;20;5;4;0;c;Rh,Rs,Rw;1.h.p.2.4") == Error(Nil)
  assert season.decode("1;1;20;5;4;0;c;Rh,Rs;1.h.p.2.4") == Error(Nil)
  assert season.decode("1;1;20;5;4;0;c;Rh,Rs,Rw;1.h.p.2.1") == Error(Nil)
  assert season.decode("2;1;20;5;4;0;c;Rh,Rs,Rw;1.h.p.2.4") == Error(Nil)
}
