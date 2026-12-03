// 5.1 Functions exercises (Parts A–F)
import { section } from "./console-mirror.js";

// ---------- Part A – Basics ----------
// A1
export function greetUser(name) {
  console.log(`Hello, ${name}!`);
}

// A2
export function isEven(number) {
  return number % 2 === 0;
}

// A3
export function maxOfThree(a, b, c) {
  let max = a;
  if (b > max) max = b;
  if (c > max) max = c;
  return max;
}

// A4
export function formatStudent(name, group, gpa) {
  return `Student ${name} from ${group} has GPA ${gpa}`;
}

// ---------- Part B – Function expressions & arrow functions ----------
// B1
export const multiply = function (a, b) {
  return a * b;
};

// B2: the same square function written three ways
function square(x) {
  return x * x;
}
const squareExpression = function (x) {
  return x * x;
};
const squareArrow = (x) => x * x; // shortest syntax

// B3
export const toUpper = (str) => str.toUpperCase();

// ---------- Part C – Parameters, defaults & rest ----------
// C1
export function calculatePrice(basePrice, taxRate = 0.12) {
  return basePrice + basePrice * taxRate;
}

// C2 — with no arguments the sum of "nothing" is 0
export function sumAll(...nums) {
  return nums.reduce((acc, n) => acc + n, 0);
}

// C3
export function average(...nums) {
  if (nums.length === 0) return null; // guard
  return sumAll(...nums) / nums.length;
}

// ---------- Part D – Callbacks & higher-order functions ----------
// D1
export function repeat(times, action) {
  for (let i = 0; i < times; i++) {
    action(i);
  }
}

// D2 — simplified .map()
export function applyToArray(arr, fn) {
  const result = [];
  for (const item of arr) {
    result.push(fn(item));
  }
  return result;
}

// D3 — simplified .filter()
export function filterPassing(scores, isPassing) {
  const result = [];
  for (const score of scores) {
    if (isPassing(score)) result.push(score);
  }
  return result;
}

// ---------- Part E – Pure vs impure ----------
// E1: addToTotal is IMPURE because it changes the outer variable `total`
// (a side effect) and its result depends on that outer state, not only on its input.
let total = 0;
function addToTotal(value) {
  total += value;
}
// Pure version: depends only on its arguments, changes nothing outside.
export function addValues(a, b) {
  return a + b;
}

// E2: in printAndDouble, `return x * 2` is the pure part;
// console.log is a side effect (it writes to the outside world).
export function double(x) {
  return x * 2;
}
export function logDouble(x) {
  const result = double(x);
  console.log("Input is:", x, "→ output:", result);
  return result;
}

// ---------- Part F – Closures & function factories ----------
// F1
export function makeMultiplier(n) {
  // The inner function is created inside makeMultiplier, so it keeps a reference
  // to makeMultiplier's scope (a closure). Even after makeMultiplier returns,
  // that scope — and the value of n — stays alive for the inner function.
  return function (x) {
    return x * n;
  };
}

// F2
export function createCounter() {
  let count = 0; // private to each counter
  return function () {
    count++;
    console.log(count);
    return count;
  };
}

// F3 (optional)
export function createIdGenerator(prefix) {
  let current = 1;
  return function () {
    const id = `${prefix}-${current}`;
    current++;
    return id;
  };
}

// ---------- Demo ----------
export function runFunctions() {
  section("A1 greetUser");
  greetUser("Aida");
  greetUser("Nurlan");

  section("A2 isEven");
  console.log(isEven(4), isEven(7));

  section("A3 maxOfThree");
  console.log(maxOfThree(1, 5, 3), maxOfThree(10, 2, 7));

  section("A4 formatStudent");
  console.log(formatStudent("Aida", "SE-101", 3.8));

  section("B1 multiply (function expression)");
  console.log(multiply(3, 4));

  section("B2 square: declaration / expression / arrow");
  console.log(square(5), squareExpression(5), squareArrow(5));

  section("B3 toUpper");
  console.log(toUpper("hello"), toUpper("college"));

  section("C1 calculatePrice");
  console.log(calculatePrice(100), calculatePrice(100, 0.2));

  section("C2 sumAll");
  console.log(sumAll(1, 2), sumAll(1, 2, 3, 4, 5), sumAll());

  section("C3 average");
  console.log(average(10, 20, 30), average());

  section("D1 repeat");
  repeat(3, function (i) {
    console.log("Hello", i);
  });

  section("D2 applyToArray");
  console.log(applyToArray([1, 2, 3], double));

  section("D3 filterPassing");
  const scores = [95, 40, 76, 88, 55];
  console.log(filterPassing(scores, (score) => score >= 60));

  section("E1 impure addToTotal vs pure addValues");
  addToTotal(5);
  addToTotal(5);
  console.log("total after two impure calls:", total);
  console.log("addValues(5, 5):", addValues(5, 5), "— same input, same output, no side effects");

  section("E2 double + logDouble");
  console.log("double(21):", double(21));
  logDouble(21);

  section("F1 makeMultiplier");
  const doubleFn = makeMultiplier(2);
  const tripleFn = makeMultiplier(3);
  console.log(doubleFn(5), tripleFn(5));

  section("F2 createCounter");
  const counterA = createCounter();
  counterA();
  counterA();
  const counterB = createCounter();
  counterB();

  section("F3 createIdGenerator");
  const genStudentId = createIdGenerator("STU");
  console.log(genStudentId());
  console.log(genStudentId());
  const genCourseId = createIdGenerator("CRS");
  console.log(genCourseId());
}
