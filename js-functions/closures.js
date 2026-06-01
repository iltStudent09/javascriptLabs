function createCounter(start = 0){
    let count = start
    return{
        increment() {
            count++;
            return count;
        },
        decrement() {
            count--;
            return count;
        },
        getCount() {
            return count;
        },
    };
};

const counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.increment()); // 3
console.log(counter.decrement()); // 2
console.log(counter.getCount()); // 2

function createLogger(prefix){
    let messageCount =0;
    return {
        log(message) {
            messageCount++;
            console.log(`[${prefix}] ${message} (Message count: ${messageCount})`);
        },
        getCount() {
            return messageCount;
        }
    };
}

const appLog = createLogger("App");
const dbLog = createLogger("DB");
appLog.log("Application started"); // [App] Application started (Message count: 1)
appLog.log("User logged in");
dbLog.log("Database connected"); // [DB] Database connected (Message count: 1)
console.log("App log count:", appLog.getCount());
appLog.log("Ready");

console.log("App log count:", appLog.getCount());
console.log("DB log count:", dbLog.getCount());