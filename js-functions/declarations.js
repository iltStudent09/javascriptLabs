// call before definition

console.log(greet('alice')); // Hello, alice!

function greet(name) {
  return `Hello, ${name}!`;
}

const farewell = function(name) {
  return `Goodbye, ${name}!`;
};

console.log(farewell('bob')); // Goodbye, bob!
