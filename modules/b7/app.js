// B7. Dynamic import: heavyModule.js is downloaded only when the button is clicked
// (check DevTools → Network).
const button = document.getElementById("heavy-btn");

button.addEventListener("click", async () => {
  const module = await import("./heavyModule.js");
  module.runHeavyTask();
});

console.log("--- B7 dynamic import --- click the button \"Run heavy task\"");
