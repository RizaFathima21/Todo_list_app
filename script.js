// Get HTML elements

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");

const emptyMessage = document.getElementById("emptyMessage");

// Get saved tasks from Local Storage

let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];


// Save tasks in Local Storage

function saveTasks() {

    localStorage.setItem("myTasks", JSON.stringify(tasks));

    displayTasks();
}


// Add a new task

function addTask() {

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    const task = {
        id: Date.now(),
        text: taskName,
        completed: false
    };

    tasks.push(task);

    taskInput.value = "";

    saveTasks();
}


// Display all tasks

function displayTasks() {

    taskList.innerHTML = "";

    let completedCount = 0;

    tasks.forEach(function(task) {

        const li = document.createElement("li");

        // Task text

        const span = document.createElement("span");

        span.textContent = task.text;

        span.className = "task-text";

        if (task.completed) {
            span.classList.add("completed");
            completedCount++;
        }

        // Action buttons

        const actions = document.createElement("div");

        actions.className = "task-actions";

        // Complete button

        const completeButton = document.createElement("button");

        completeButton.textContent = task.completed ? "Undo" : "Done";

        completeButton.className = "complete-btn";

        completeButton.onclick = function() {
            toggleTask(task.id);
        };


        // Edit button

        const editButton = document.createElement("button");

        editButton.textContent = "Edit";

        editButton.className = "edit-btn";

        editButton.onclick = function() {
            editTask(task.id);
        };


        // Delete button

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-btn";

        deleteButton.onclick = function() {
            deleteTask(task.id);
        };


        actions.appendChild(completeButton);
        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        li.appendChild(span);
        li.appendChild(actions);

        taskList.appendChild(li);

    });


    // Update task information

    totalTasks.textContent = "Total Tasks: " + tasks.length;

    completedTasks.textContent = "Completed: " + completedCount;

    // Show empty message

    emptyMessage.style.display =
        tasks.length === 0 ? "block" : "none";

}


// Edit a task

function editTask(id) {

    const task = tasks.find(function(item) {
        return item.id === id;
    });

    const newTask = prompt("Edit your task:", task.text);

    if (newTask !== null && newTask.trim() !== "") {

        task.text = newTask.trim();

        saveTasks();
    }
}


// Complete or undo a task

function toggleTask(id) {

    const task = tasks.find(function(item) {
        return item.id === id;
    });

    task.completed = !task.completed;

    saveTasks();
}


// Delete a task

function deleteTask(id) {

    if (confirm("Are you sure you want to delete this task?")) {

        tasks = tasks.filter(function(item) {
            return item.id !== id;
        });

        saveTasks();
    }
}


// Allow Enter key to add tasks

taskInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});


// Display saved tasks when page opens

displayTasks();