const settings = {
    theme: "dark",
    fontSize: 14,
    language: "en",
    notifications: true,
};

// Iterate over keys
console.log("Keys:", Object.keys(settings)); // ["theme", "fontSize", "language", "notifications"]

// Iterate over values
console.log("Values:", Object.values(settings)); // ["dark", 14, "en", true]
console.log("\nAll entries:");
for (const [key, value] of Object.entries(settings)) {
    console.log(`${key}: ${value}`);
}

const text = "the cat sat on the mat the cat";
const words = text.split(" ");
const freq = {};

for (const word of words) {
    freq[word] = (freq[word] || 0) + 1;
}
console.log("\nWord frequencies:");
for (const [word, count] of Object.entries(freq)) {
    console.log(`${word}: ${count}`);
}