import { Person, Student, Teacher } from "./models/index.js";

console.log("--- B5 barrel file ---");
const people = [
  new Person("Bakyt", 45),
  new Student("Aida", 19, "SE-101"),
  new Teacher("Eldar", 35, "Web Programming"),
];
people.forEach((p) => console.log(p.introduce()));
