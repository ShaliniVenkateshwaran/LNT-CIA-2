// Task 11: Using async/await with try/catch

const fs = require("fs").promises;

function saveTaskPromise(task) {
    return fs.appendFile("nonexistent/tasks.txt", task + "\n");
}

async function saveTaskAsync(task) {
    try {
        await saveTaskPromise(task);
        console.log("Task saved successfully!");
    } catch (err) {
        console.error("Error caught:", err.message);
    }
}

saveTaskAsync("Learn async and await");