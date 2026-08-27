// Task 8: Saving a task using fs.appendFile and an error-first callback

const fs = require("fs");

function saveTaskCallback(task, callback) {
    fs.appendFile("tasks.txt", task + "\n", (err) => {
        if (err) {
            callback(err);
            return;
        }

        callback(null);
    });
}

saveTaskCallback("Complete Node.js assignment", (err) => {
    if (err) {
        console.log("Failed to save the task:", err.message);
    } else {
        console.log("Task saved successfully!");
    }
});