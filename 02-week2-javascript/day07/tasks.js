const people = [
  { id: 1, name: "Ana", age: 22 },
  { id: 2, name: "Ben", age: 17 },
  { id: 3, name: "Cara", age: 30 },
  { id: 4, name: "Dan", age: 17 },
];

export function getAdults(list) {
  // TODO: return people age >= 18
}

export function getNames(list) {
  // TODO: return ["Ana","Ben",...]
}

export function countByAge(list) {
  // TODO: return { 17: 2, 22: 1, 30: 1 }
}

console.log("getAdults expected 2 ->", getAdults(people).length);
console.log("getNames expected 4 ->", getNames(people).length);
console.log("countByAge expected keys 17,22,30 ->", countByAge(people));
