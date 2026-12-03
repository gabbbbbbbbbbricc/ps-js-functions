// B3. Default import + named imports in one statement
import createConfig, { API_URL, TIMEOUT } from "./config.js";

console.log("--- B3 config ---");
console.log("API_URL:", API_URL, "TIMEOUT:", TIMEOUT);
console.log("dev config:", createConfig("dev"));
