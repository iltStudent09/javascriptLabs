const double1 = (n) => {
    return n * 2;
};

//concise version
const double2 = (n) => n * 2;

//single parameter does not require parentheses
const double3 = n => n * 2;

console.log(double1(5)); // 10
console.log(double2(5));
console.log(double3(5));

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const evens = numbers.filter(n => n % 2 === 0);
const doubles = numbers.map(n => n * 2);
const sum = numbers.reduce((acc, n) => acc + n, 0);

console.log(evens);
console.log(doubles);
console.log(sum);