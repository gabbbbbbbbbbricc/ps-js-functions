// B2. Import a default export (any local name is allowed)
import createUser from "./user.js";

console.log("--- B2 createUser (default export) ---");
const users = [
  createUser("Aida", "student"),
  createUser("Nurlan", "teacher"),
  createUser("Amina", "admin"),
];
users.forEach((u) => console.log(u));
