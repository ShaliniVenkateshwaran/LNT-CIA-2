const fs = require('fs');

console.log("Task Logger Started");

// Read the file asynchronously
fs.readFile('task2/tasks.txt', 'utf8', (err, data) => {
    if (err) {
        console.error("Error reading file:", err.message);
        return;
    }

    console.log("File contents:");
    console.log(data);
});

// This runs immediately before the file read is completed
console.log("This message prints before the file contents.");