class TaskManager {
    constructor() {
        this.tasks = [];
        this.nextId = 1;
    }

    add(title, options = {}) {
        const { priority = "medium", dueDate = null } = options;
        const task = {
            id: this.nextId++,
            title,
            priority,
            dueDate,
            completed: false,
        }
        this.tasks.push(task);
        return task;
    }

    complete(id) {
        this.tasks = this.tasks.map(task =>
            task.id === id ? { ...task, completed: true } : task
        );
    }

    remove(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
    }

    list({showCompleted = true } = {}) {
        const filtered = showCompleted 
        ? this.tasks 
        : this.tasks.filter(t => !t.completed);
        for (const { id, title, priority, completed } of filtered) {
            const status = completed ? "✓" : " ";
            console.log(`[${status}] (${priority}) ${id}: ${title}`);
        }
    }
    
    stats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        const pending = total - completed;
        return { total, completed, pending };
    }
}

// use task manager
const mgr = new TaskManager();
mgr.add("Review pull request", { priority: "high" });
mgr.add("Update documentation");
mgr.add("Fix login bug", { priority: "high" });
mgr.add("Write unit tests", { priority: "low" });
console.log("All tasks:");
mgr.list();
mgr.complete(1);
mgr.complete(3);
console.log("\nAfter completing #1 and #3:");
mgr.list();
console.log("\nPending only:");
mgr.list({ showCompleted: false });
const { total, completed, pending } = mgr.stats();
console.log(`\nStats: ${total} total, ${completed} done, ${pending} pending`);
mgr.remove(2);
