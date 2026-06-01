function createUser(name, role = 'user', active = true) {
  return {
    name,
    role,
    active
  };
}

console.log(createUser('Alice')); // { name: 'Alice', role: 'user', active: true }
console.log(createUser('Bob', 'admin')); // { name: 'Bob', role: 'admin', active: true }
console.log(createUser('Charlie', 'moderator', false)); // { name: 'Charlie', role: 'moderator', active: false }

function sum(...numbers) {
  return numbers.reduce((acc, n) => acc + n, 0);
}

console.log("sum(1, 2, 3)", sum(1, 2, 3));
console.log("sum(10, 20, 30, 40)", sum(10, 20, 30, 40));

function logAll(label, ...values){
  console.log(`${label}:`, ...values);
}

logAll("Fruits", "apple", "banana", "cherry");