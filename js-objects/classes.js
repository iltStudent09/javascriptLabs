class Task {
    constructor(title, priority = "medium") {
        this.title = title;
        this.priority = priority;
        this.completed = false;
        this.createdAt = new Date().toISOString();
    }

    complete() {
        this.completed = true;
        return `Completed task: ${this.title}`;
    }

    toString() {
        const status = this.completed ? "" : "o";
        return `${status} [${this.priority}] ${this.title}`;
    }
}

const task1 = new Task("Buy groceries", "high");
const task2 = new Task("Walk the dog");

console.log(task1.toString()); // o [high] Buy groceries
console.log(task2.toString()); // o [medium] Walk the dog

console.log(task1.complete()); // Completed task: Buy groceries
console.log(task1.toString()); //  [high] Buy groceries

class timedTask extends Task {
    constructor(title, priority, dueDate) {
        super(title, priority);
        this.dueDate = dueDate;
    }
    
    isOverdue() {
        return !this.completed && new Date() > new Date(this.dueDate);
    }
    toString() {
        const base = super.toString();
        const due = this.isOverdue() ? " (overdue)" : `(due: ${this.dueDate})`;
        return base + due;
    }

}

const deadlineTask = new timedTask("Submit report", "high", "2024-06-30T17:00:00Z");
console.log(deadlineTask.toString()); // o [high] Submit report (due: 2024-06-30T17:00:00Z)