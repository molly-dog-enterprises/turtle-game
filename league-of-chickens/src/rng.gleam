//// A tiny seeded random number generator (Park-Miller). Every roll in the
//// game goes through here, so the same seed always gives the same game.
//// The numbers stay well inside what JavaScript can hold exactly.

import gleam/int

const modulus = 2_147_483_647

/// The next seed in the sequence. Never returns 0.
pub fn next(seed: Int) -> Int {
  let s = case seed % modulus {
    0 -> 1
    x if x < 0 -> x + modulus
    x -> x
  }
  s * 16_807 % modulus
}

/// A seed read as a number from 0.0 up to (not including) 1.0.
pub fn unit(seed: Int) -> Float {
  int.to_float(seed % modulus) /. 2_147_483_647.0
}

/// A seed read as a whole number from 0 up to (not including) n.
pub fn below(seed: Int, n: Int) -> Int {
  case n <= 0 {
    True -> 0
    False -> seed / 7 % n
  }
}
