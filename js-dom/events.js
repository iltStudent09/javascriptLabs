const log = document.querySelector("#log");
function addLog(message) {
const time = new Date().toLocaleTimeString();
log.innerHTML += `<div>[${time}] ${message}</div>`;
log.scrollTop = log.scrollHeight;
}
// Click event with event object inspection
const box = document.querySelector("#click-box");
box.addEventListener("click", (e) => {
addLog(`Clicked! target: ${e.target.id}, type: ${e.type}`);
addLog(` Position: (${e.clientX}, ${e.clientY})`);
});
// Form submission — prevent default
const form = document.querySelector("#name-form");
form.addEventListener("submit", (e) => {
e.preventDefault();
const name = document.querySelector("#username").value.trim();
if (name) {
addLog(`Form submitted: "${name}"`);
document.querySelector("#username").value = "";
} else {
addLog("Form submitted with empty name — ignored");
}
});
// Keyboard events
document.addEventListener("keydown", (e) => {
if (e.key === "Escape") {
addLog("Escape pressed — clearing log");
log.innerHTML = "";
}
});
// Input event — real-time tracking
const input = document.querySelector("#username");
input.addEventListener("input", (e) => {
addLog(`Typing: "${e.target.value}"`);
});
addLog("Event listeners ready. Try clicking, typing, and submitting.");
addLog("Press Escape to clear the log.");