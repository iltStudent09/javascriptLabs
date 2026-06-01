// Array spread
const fruits = ["apple", "banana"];
const moreFruits = [...fruits, "cherry", "date"];
console.log("Merged:", moreFruits);
// Object spread — copy and override
const defaults = { theme: "light", fontSize: 14, lang: "en" };
const userPrefs = { fontSize: 16, lang: "fr" };
const config = { ...defaults, ...userPrefs };
console.log("Config:", config);
// Spread for function arguments
const nums = [5, 12, 8, 3, 17];
console.log("Max:", Math.max(...nums));


// Rest in object destructuring
const { theme, ...otherSettings } = config;
console.log("Theme:", theme);
console.log("Other:", otherSettings);
// Rest in function parameters
function logFirst(first, ...remaining) {
console.log("First:", first);
console.log("Remaining:", remaining);
}
logFirst("alpha", "beta", "gamma", "delta");