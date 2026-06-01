const form = document.querySelector("#add-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#todo-list");
const countDisplay = document.querySelector("#task-count");
function updateCount() {
const total = list.children.length;
const done = list.querySelectorAll("li.done").length;
const pending = total - done;
countDisplay.textContent = `${total} tasks (${pending}
pending, ${done} done)`;
}
function createTaskItem(text) {
const li = document.createElement("li");
const span = document.createElement("span");
span.textContent = text;
span.classList.add("task-text");
const deleteBtn = document.createElement("button");
deleteBtn.textContent = "Delete";
deleteBtn.classList.add("delete-btn");
li.appendChild(span);
li.appendChild(deleteBtn);
return li;
}
// Add new tasks via form
form.addEventListener("submit", (e) => {
e.preventDefault();
const text = input.value.trim();
if (!text) return;
const li = createTaskItem(text);
list.appendChild(li);
input.value = "";
input.focus();
updateCount();
});
// Event delegation — ONE listener on the parent <ul>
list.addEventListener("click", (e) => {
// Handle delete button clicks
if (e.target.classList.contains("delete-btn")) {
const li = e.target.closest("li");
li.remove();
updateCount();
return;
}
// Handle task text clicks — toggle done
const li = e.target.closest("li");
if (li) {
li.classList.toggle("done");
updateCount();
}
});
// Add some starter tasks
const starterTasks = [
"Complete JavaScript Fundamentals slides",
"Practice destructuring exercises",
"Build a DOM manipulation project",
];
for (const task of starterTasks) {
const li = createTaskItem(task);
list.appendChild(li);
}
updateCount();
