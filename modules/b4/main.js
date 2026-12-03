import { sum, average } from "./stats.js";

console.log("--- B4 stats (import * as math) ---");
console.log("sum([2, 4, 6, 8]) =", sum([2, 4, 6, 8]));
console.log("average([2, 4, 6, 8]) =", average([2, 4, 6, 8]));
console.log("average([]) =", average([]));
