// Task 5: Using process.argv and process.stdin

const taskDescription = process.argv[2];

if (!taskDescription) {
    console.log("Please provide a task description.");
    console.log('Example: node task5.js "Complete assignment"');
    process.exit();
}

console.log(`Task: ${taskDescription}`);

process.stdout.write("Do you want to save this task? (y/n): ");

process.stdin.setEncoding("utf8");

process.stdin.on("data", (input) => {
    const answer = input.trim().toLowerCase();

    if (answer === "y") {
        console.log(`Task saved: ${taskDescription}`);
    } else if (answer === "n") {
        console.log("Task was not saved.");
    } else {
        console.log("Invalid response. Please enter y or n.");
    }

    process.exit();
});