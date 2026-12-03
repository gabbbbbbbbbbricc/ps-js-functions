// 5.2 OOP – Practice exercises (A1–A7)
import { section } from "./console-mirror.js";

// A1. Object literal → class
export class Student {
  constructor(firstName, lastName, group) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.group = group;
  }
  greet() {
    console.log(`Hi, I'm ${this.firstName} from ${this.group}`);
  }
}

// A2. Constructor function → class (+ isLong)
export class Course {
  constructor(title, hours) {
    this.title = title;
    this.hours = hours;
  }
  describe() {
    console.log(`${this.title} – ${this.hours} hours`);
  }
  isLong() {
    return this.hours >= 60;
  }
}

// A3. Encapsulation with a private field
export class BankAccount {
  #balance = 0;

  constructor(owner) {
    this.owner = owner;
  }
  deposit(amount) {
    if (amount > 0) this.#balance += amount;
  }
  withdraw(amount) {
    if (amount <= 0) return;
    if (amount > this.#balance) {
      console.log(`${this.owner}: cannot withdraw ${amount}, balance is only ${this.#balance}`);
      return;
    }
    this.#balance -= amount;
  }
  getBalance() {
    return this.#balance;
  }
}

// A4. Inheritance: Person → Student / Teacher
export class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  introduce() {
    console.log(`Hi, I'm ${this.name}, ${this.age} years old.`);
  }
}

export class CollegeStudent extends Person {
  constructor(name, age, group) {
    super(name, age);
    this.group = group;
  }
  introduce() {
    console.log(`Hi, I'm ${this.name}, I study in group ${this.group}.`);
  }
}

export class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }
  introduce() {
    console.log(`Hi, I'm ${this.name}, I teach ${this.subject}.`);
  }
}

// A5. Polymorphism with shapes
export class Shape {
  area() {
    throw new Error("Not implemented");
  }
}
export class Rectangle extends Shape {
  constructor(width, height) {
    super();
    this.width = width;
    this.height = height;
  }
  area() {
    return this.width * this.height;
  }
}
export class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }
  area() {
    return Math.PI * this.radius ** 2;
  }
}

// A6. Todo list domain model (+ bonus removeCompleted)
export class TodoItem {
  constructor(title, completed = false) {
    this.title = title;
    this.completed = completed;
  }
  toggle() {
    this.completed = !this.completed;
  }
}

export class TodoList {
  constructor(name) {
    this.name = name;
    this.items = [];
  }
  addItem(title) {
    const item = new TodoItem(title);
    this.items.push(item);
    return item;
  }
  getCompleted() {
    return this.items.filter((item) => item.completed);
  }
  getPending() {
    return this.items.filter((item) => !item.completed);
  }
  removeCompleted() {
    this.items = this.getPending();
  }

  // A7. OOP + DOM
  render(containerElement) {
    containerElement.innerHTML = "";
    const heading = document.createElement("h3");
    heading.textContent = this.name;
    const ul = document.createElement("ul");
    for (const item of this.items) {
      const li = document.createElement("li");
      li.textContent = `${item.completed ? "[x]" : "[ ]"} ${item.title}`;
      li.style.cursor = "pointer";
      li.title = "Click to toggle";
      li.addEventListener("click", () => {
        item.toggle();
        this.render(containerElement);
      });
      ul.append(li);
    }
    containerElement.append(heading, ul);
  }
}

export function runOop(todoContainer) {
  section("A1 Student class");
  const s1 = new Student("Aida", "Uulu", "SE-101");
  const s2 = new Student("Amina", "Shaidullaeva", "SE-102");
  s1.greet();
  s2.greet();

  section("A2 Course class");
  const web = new Course("Web Programming 1", 90);
  const ethics = new Course("IT Ethics", 30);
  web.describe();
  ethics.describe();
  console.log("isLong:", web.isLong(), ethics.isLong());

  section("A3 BankAccount (private #balance)");
  const acc = new BankAccount("Nurlan");
  acc.deposit(100);
  acc.withdraw(30);
  console.log(acc.getBalance()); // 70
  acc.withdraw(500); // bonus message
  console.log("acc.balance from outside:", acc.balance); // undefined — field is private

  section("A4 Inheritance");
  new CollegeStudent("Aida", 19, "SE-101").introduce();
  new Teacher("Eldar", 35, "Web Programming").introduce();

  section("A5 Polymorphism");
  const shapes = [new Rectangle(3, 4), new Circle(2), new Rectangle(5, 6)];
  for (const shape of shapes) {
    console.log(`${shape.constructor.name}: ${shape.area().toFixed(2)}`);
  }
  try {
    new Shape().area();
  } catch (e) {
    console.error("Shape.area():", e.message);
  }

  section("A6 TodoList");
  const list = new TodoList("Homework");
  list.addItem("Finish JS basics");
  const fnTask = list.addItem("Finish JS functions");
  list.addItem("React components");
  fnTask.toggle();
  console.log("completed:", list.getCompleted().map((i) => i.title));
  console.log("pending:", list.getPending().map((i) => i.title));

  section("A7 TodoList.render() → see the list on the page");
  list.render(todoContainer);

  const copy = new TodoList("removeCompleted demo");
  copy.addItem("a").toggle();
  copy.addItem("b");
  copy.removeCompleted();
  console.log("after removeCompleted:", copy.items.map((i) => i.title));
}
