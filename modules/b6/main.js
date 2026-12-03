// B6. Side-effect import: we import the module only for what it does when it runs
// (logging + setting a global flag), not for any exported value.
// That is why there are no curly braces and no name: import "./analytics.js".
// A module runs only once, even if it is imported many times.
import "./analytics.js";

console.log("--- B6 side-effect import ---");
console.log("window.analyticsEnabled =", window.analyticsEnabled);
