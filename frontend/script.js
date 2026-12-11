
// Backend API URL

const API_URL = "http://localhost:5000/api/tasks";


// Get HTML elements

const taskForm = document.getElementById("taskForm");

const taskInput = document.getElementById("taskInput");

const subjectInput = document.getElementById("subjectInput");

const deadlineInput = document.getElementById("deadlineInput");

const taskList = document.getElementById("taskList");

const emptyMessage = document.getElementById("emptyMessage");


// Store tasks received from backend

let tasks = [];


// GET: Fetch all tasks

async function getTasks() {

    try {

        const response = await fetch(API_URL);

        tasks = await response.json();

        displayTasks();

    }
    catch (error) {

        console.log("Error fetching tasks:", error);

    }

}


// POST: Add new task

taskForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const newTask = {

        title: taskInput.value,

        subject: subjectInput.value,

        deadline: deadlineInput.value

    };

    try {

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(newTask)

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        taskForm.reset();

        getTasks();

    }
    catch (error) {

        alert(error.message);

    }

});


// Display tasks

function displayTasks() {

    taskList.innerHTML = "";

    emptyMessage.style.display =
        tasks.length === 0 ? "block" : "none";


    tasks.forEach(function(task) {

        const card = document.createElement("div");

        card.className = "task-card";


        const info = document.createElement("div");

        info.className = "task-info";


        const heading = document.createElement("h3");

        heading.textContent = task.title;

        if (task.completed) {
            heading.classList.add("completed");
        }


        const subject = document.createElement("p");

        subject.textContent = "Subject: " + task.subject;


        const deadline = document.createElement("p");

        deadline.textContent = "Deadline: " + task.deadline;


        info.appendChild(heading);

        info.appendChild(subject);

        info.appendChild(deadline);


        // Complete / Undo button

        const completeButton = document.createElement("button");

        completeButton.className = "complete-btn";

        completeButton.textContent =
            task.completed ? "Undo" : "Complete";


        completeButton.addEventListener("click", function() {

          toggleTask(task._id, !task.completed);

        });


        // Delete button

        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-btn";

        deleteButton.textContent = "Delete";


        deleteButton.addEventListener("click", function() {

            deleteTask(task._id);

        });


        const actions = document.createElement("div");

        actions.appendChild(completeButton);

        actions.appendChild(deleteButton);


        card.appendChild(info);

        card.appendChild(actions);

        taskList.appendChild(card);

    });


    updateDashboard();

}


// PUT: Update task

async function toggleTask(id, completed) {

    try {

        const response = await fetch(`${API_URL}/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                completed: completed
            })

        });

        if (!response.ok) {
            throw new Error("Unable to update task");
        }

        getTasks();

    }
    catch (error) {

        alert(error.message);

    }

}


// DELETE: Delete task

async function deleteTask(id) {

    try {

        const response = await fetch(`${API_URL}/${id}`, {

            method: "DELETE"

        });

        if (!response.ok) {
            throw new Error("Unable to delete task");
        }

        getTasks();

    }
    catch (error) {

        alert(error.message);

    }

}


// Update dashboard

function updateDashboard() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;


    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("pendingTasks").textContent = pending;

}


// Load tasks when page opens

getTasks();
