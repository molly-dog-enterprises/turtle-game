import * as $int from "../gleam_stdlib/gleam/int.mjs";
import { remainderInt } from "./gleam.mjs";

const modulus = 2_147_483_647;

/**
 * The next seed in the sequence. Never returns 0.
 */
export function next(seed) {
  let _block;
  let $ = remainderInt(seed, modulus);
  if ($ === 0) {
    _block = 1;
  } else {
    let x = $;
    if (x < 0) {
      _block = x + modulus;
    } else {
      _block = $;
    }
  }
  let s = _block;
  return remainderInt(s * 16_807, modulus);
}

/**
 * A seed read as a number from 0.0 up to (not including) 1.0.
 */
export function unit(seed) {
  return $int.to_float(remainderInt(seed, modulus)) / 2147483647.0;
}

/**
 * A seed read as a whole number from 0 up to (not including) n.
 */
export function below(seed, n) {
  let $ = n <= 0;
  if ($) {
    return 0;
  } else {
    return remainderInt((globalThis.Math.trunc(seed / 7)), n);
  }
}
