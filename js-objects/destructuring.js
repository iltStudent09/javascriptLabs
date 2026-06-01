const user = {
  name: 'Alice',
  age: 30,
  role: 'admin',
  address: 'boston',
  state: 'MA'
}; 
// 1) Basic destructuring:
// Pull properties from an object into variables with matching names.
// Equivalent to:
// const name = user.name;
// const age = user.age;
const { name, age } = user;
console.log("name:", name);
console.log("age:", age);

// 2) Renaming while destructuring:
// Extract 'role' but store it in a new variable called 'userRole'.
// This is useful when you want clearer variable names or to avoid conflicts.
const { role: userRole } = user;
console.log("userRole:", userRole);

// 3) Default values:
// If the property does not exist, the default is used.
// user.country is undefined, so country becomes 'USA'.
const { country = 'USA' } = user;
console.log("country:", country);

// 4) Nested destructuring:
// You can destructure objects inside other objects in one statement.
const company = {
  name: "Tech Co",
  location: {
    city: "San Francisco",
    state: "CA"
  }
};

// Extract nested values from company.location
const {
  name: companyName,
  location: { city, state: companyState }
} = company;

console.log("companyName:", companyName);
console.log("city:", city);
console.log("companyState:", companyState);

const colors= ["red", "green", "blue", "yellow", "purple"];

//basic
const [first, second] = colors;
console.log(first, second);

//skipping elements
const [,,third] = colors;
console.log(third);

//rest operator
const [primary, ...secondary] = colors;
console.log("primary:", primary);
console.log("secondary:", secondary);

//swapping variables
let a = 1, b = 2;
[a, b] = [b, a];
console.log("a:", a);
console.log("b:", b);
console.log("swapped", a, b);

function formatUser({ name, age, role }) {
    return `${name} is a ${age}-year-old ${role}.`;
}

console.log(formatUser(user)); // Alice is a 30-year-old admin.