// Modify content
title.textContent = "DOM Practice — Modified!";
// Modify styles via classList
const highlightBtn = document.querySelector("#btn-highlight");
highlightBtn.addEventListener("click", () => {
title.classList.toggle("highlight");
});
// Create and append a new element
const addBtn = document.querySelector("#btn-add");
const fruitList = document.querySelector("#fruit-list");
const newFruits = ["Dragonfruit", "Elderberry", "Fig", "Grape"];
let fruitIndex = 0;
addBtn.addEventListener("click", () => {
if (fruitIndex < newFruits.length) {
const li = document.createElement("li");
li.textContent = newFruits[fruitIndex];
fruitList.appendChild(li);
fruitIndex++;
} else {
addBtn.textContent = "No more fruits!";
addBtn.disabled = true;
}
});
// Clear the list
const clearBtn = document.querySelector("#btn-clear");
clearBtn.addEventListener("click", () => {
fruitList.innerHTML = "";
fruitIndex = 0;
addBtn.textContent = "Add Fruit";
addBtn.disabled = false;
});
