const fs = require('fs');

fs.readFile('task2/tasks.txt', 'utf8', (err, data) => {
    if (err) {
        console.error("Error reading file:", err.message);
        return;
    }

    console.log("Tasks from tasks.txt:");
    console.log(data);
});