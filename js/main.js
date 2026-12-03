import { mirrorConsole } from "./console-mirror.js";
import { runFunctions } from "./functions.js";
import { runOop } from "./oop.js";
import { runSpreadRest } from "./spread-rest.js";

const original = { log: console.log, error: console.error };

function runInto(outputId, fn) {
  Object.assign(console, original);
  mirrorConsole(document.getElementById(outputId));
  fn();
}

runInto("functions-output", runFunctions);
runInto("oop-output", () => runOop(document.getElementById("todo-container")));
runInto("spread-output", runSpreadRest);

// Modules: each entry file logs when it is imported.
// The console stays mirrored into this panel so B7 clicks also show up here.
Object.assign(console, original);
mirrorConsole(document.getElementById("modules-output"));

const moduleEntries = [
  "../modules/b1/main.js",
  "../modules/b2/app.js",
  "../modules/b3/app.js",
  "../modules/b4/main.js",
  "../modules/b5/schoolApp.js",
  "../modules/b6/main.js",
  "../modules/b7/app.js",
];
for (const entry of moduleEntries) {
  await import(entry); // in order, so the output is readable
}
