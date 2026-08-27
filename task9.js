// Task 9: Using setTimeout and setInterval

let taskCount = 0;

taskCount = 3;

// Log a reminder after 5 seconds
setTimeout(() => {
    console.log("Reminder: review your tasks");
}, 5000);

// Print the number of tasks every 3 seconds
const intervalId = setInterval(() => {
    console.log(`Tasks logged so far: ${taskCount}`);
}, 3000);

// Stop the interval after 15 seconds
setTimeout(() => {
    clearInterval(intervalId);
    console.log("Task counter stopped.");
}, 15000);