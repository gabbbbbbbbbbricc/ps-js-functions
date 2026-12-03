// 5.4 Spread & Rest operators (C1–C8)
import { section } from "./console-mirror.js";

// C3
export function sum(...nums) {
  return nums.reduce((acc, n) => acc + n, 0);
}
export function average(...nums) {
  return sum(...nums) / nums.length; // 0 / 0 → NaN for no arguments
}

// C8
export function maxScore(first, ...rest) {
  if (first === undefined) return null; // no scores passed
  return Math.max(first, ...rest);
}

export function runSpreadRest() {
  section("C1 Spread with arrays");
  const frontEnd = ["HTML", "CSS", "JavaScript"];
  const backEnd = ["Node.js", "Express"];
  const fullStack = [...frontEnd, ...backEnd];
  const withReact = ["React", ...frontEnd];
  console.log(fullStack);
  console.log(withReact);

  section("C2 Spread with objects");
  const baseUser = { name: "Aida", role: "student" };
  const extra = { group: "SE-101", active: true };
  const userProfile = { ...baseUser, ...extra };
  const promotedUser = { ...userProfile, role: "class_rep" };
  console.log(userProfile);
  console.log(promotedUser);

  section("C3 Rest parameters");
  console.log("sum(1, 2, 3) =", sum(1, 2, 3));
  console.log("average(10, 20, 30, 40) =", average(10, 20, 30, 40));
  console.log("average() =", String(average()));

  section("C4 Rest in array destructuring");
  const marks = [98, 87, 76, 65, 54];
  const [top1, top2, ...others] = marks;
  console.log(`Top students: ${top1}, ${top2}. Others: ${JSON.stringify(others)}.`);

  section("C5 Rest in object destructuring");
  const course = {
    code: "SE101",
    title: "Intro to Software Engineering",
    credits: 6,
    semester: "Fall",
    instructor: "Nurlan Shaidullaev",
  };
  const { code, title, ...details } = course;
  console.log(code, title, details);

  section("C6 Immutable update (object)");
  const student = { id: 1, name: "Aida", group: "SE-101", gpa: 3.8 };
  const updatedStudent = { ...student, gpa: 3.9 };
  console.log("original:", student);
  console.log("updated:", updatedStudent);

  section("C7 Immutable update (array)");
  const groups = ["SE-101", "SE-102"];
  const withEnd = [...groups, "SE-103"];
  const withStart = ["SE-001", ...groups];
  console.log("original:", groups);
  console.log(withEnd, withStart);

  section("C8 Combine rest & spread");
  console.log(maxScore(70, 95, 88), maxScore(42), maxScore());
}
