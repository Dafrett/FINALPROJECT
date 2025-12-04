"use strict";

// Array //
let tasks = [];
let taskID = 1;

// function date //

function getDate() {
    return new Date().toISOString().split("T")[0];
}

// Generate a Table //

function generateTable() {
    let html = `
        <table border="1" cellspacing="0" cellpadding="6">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Task</th>
                    <th>Priority</th>
                    <th>Date</th>
                    <th>Important</th>
                    <th>Completed</th>
                    <th>Action</th>
                </tr>
            </thead>
            </tbody>
    `;

    tasks.forEach(task => {

    // colors //
    let priorityClass= "";

    if (!task.important) {
        switch (task.priority) {
            case "Low":
                priorityClass = "priority-low";
                break;
            case "Medium":
                priorityClass = "priority-medium";
                break;
            case "High":
                priorityClass = "priority-high";
                break;
        }
    }

    // important and completed //

    let rowClass = "";
    if (task.completed) {
        rowClass += " completed";
    }

    if (task.important) {
        rowClass += " important";
    }

    rowClass = rowClass.trim();

    // table //
        html += `
            <tr class="${rowClass}">
                <td>${task.id}</td>
                <td>${task.name}</td>
                <td class="${priorityClass}">${task.priority}</td>

                <td>
                    <input type= "date" value="${task.date}" onchange="updateTask(${task.id}, 'date', this.value)">
                </td>

                <td>${task.important ? "Yes" : "No"}</td>


                <td>
                    <input type="checkbox" ${task.completed ? "checked" : ""} onchange="updateTask(${task.id}, 'completed', this.checked)">
                    
                </td>

                <td>
                    <button onclick="deleteTask(${task.id})">Delete</button>
                </td>

            </tr>
            
            `;
    });

    html += `</table>`;
            document.getElementById("taskmanager").innerHTML = html;

}

    // functions //

function updateDate(id, newDate) {
        let task = tasks.find(t => task.id === id);
        if (task) {
            task.date = newDate;
        }
}

function updateCompleted(id, isChecked) {
    let task = tasks.find(tasks => tasks.id === id);
    if (task) {
        task.completed = isChecked;
        logTasks();
    }
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    generateTable();
    logTasks();
}

function logTasks() {
    console.log("All tasks:", JSON.stringify(tasks, null, 2));
}


function updateTask(id, key, value){
    let task = tasks.find(task => task.id === id);
    if (!task) return;
        task[key] = value;
        generateTable();
    
}


// form //

document.getElementById("newTaskForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let task = {
        id: taskID++,
        name: document.getElementById("taskName").value,
        priority: document.getElementById("taskPriority").value,
        date: getDate(),
        important: document.getElementById("taskImportant").checked,
        completed: false
    };

    tasks.push(task);
    generateTable();
    this.reset();
    logTasks();

    });