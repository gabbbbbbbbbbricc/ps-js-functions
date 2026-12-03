// B2. Default export: a user factory with a running counter for ids
let nextId = 1;

export default function createUser(name, role) {
  return { id: nextId++, name, role };
}
