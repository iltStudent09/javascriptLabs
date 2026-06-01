function  applyOperation(a, b, operation) {
  return operation(a, b);
}  

const add = (a , b) => a + b;
const multiply = (a , b) => a * b;

console.log(applyOperation(5, 3, add)); // Output: 8
console.log(applyOperation(5, 3, multiply)); // Output: 15

function createMultiplier(factor) {
    return function(number) {
        return number * factor;
    };
}

const triple = createMultiplier(3);
const tenX = createMultiplier(10);

console.log("triple(5):", triple(5)); // Output: 15
console.log("tenX(7):", tenX(7)); // Output: 70