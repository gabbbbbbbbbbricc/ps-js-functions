// B4. Namespace import of the module from B1
import * as math from "../b1/mathUtils.js";

export function sum(numbers) {
  return numbers.reduce((acc, n) => math.add(acc, n), 0);
}

export function average(numbers) {
  if (numbers.length === 0) return null;
  return math.divide(sum(numbers), numbers.length);
}
