// Task 10: Saving a task using Promises

const fs = require("fs").promises;

function saveTaskPromise(task) {
    return fs.appendFile("tasks.txt", task + "\n");
}

saveTaskPromise("Learn JavaScript Promises")
    .then(() => {
        console.log("Task saved successfully!");
    })
    .catch((err) => {
        console.error("Failed to save the task:", err.message);
    });