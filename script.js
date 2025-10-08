const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// ✅ Load tasks from local storage when page loads
document.addEventListener("DOMContentLoaded", loadTasks);
addBtn.addEventListener("click", addTask);

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const task = {
    text: taskText,
    completed: false
  };

  addTaskToDOM(task);
  saveTaskToLocalStorage(task);

  taskInput.value = "";
}

// 🧩 Add task element to the DOM
function addTaskToDOM(task) {
  const li = document.createElement("li");
  if (task.completed) li.classList.add("completed");

  const span = document.createElement("span");
  span.textContent = task.text;
  span.classList.add("task-text");
  li.appendChild(span);

  // ✅ Complete button
  const completeBtn = document.createElement("button");
  completeBtn.textContent = "✅";
  completeBtn.addEventListener("click", () => {
    li.classList.toggle("completed");
    updateTaskStatus(span.textContent, li.classList.contains("completed"));
  });

  // ✏️ Edit button
  const editBtn = document.createElement("button");
  editBtn.textContent = "✏️";
  editBtn.classList.add("edit");
  editBtn.addEventListener("click", () => {
    const newText = prompt("Edit your task:", span.textContent);
    if (newText !== null && newText.trim() !== "") {
      updateTaskText(span.textContent, newText);
      span.textContent = newText;
    }
  });

  // ❌ Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "❌";
  deleteBtn.classList.add("delete");
  deleteBtn.addEventListener("click", () => {
    taskList.removeChild(li);
    deleteTaskFromLocalStorage(span.textContent);
  });

  li.appendChild(completeBtn);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);
}

// 💾 Save a new task to local storage
function saveTaskToLocalStorage(task) {
  const tasks = getTasksFromLocalStorage();
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// 📦 Get all tasks from local storage
function getTasksFromLocalStorage() {
  const tasks = localStorage.getItem("tasks");
  return tasks ? JSON.parse(tasks) : [];
}

// 🔄 Load and display tasks from local storage
function loadTasks() {
  const tasks = getTasksFromLocalStorage();
  tasks.forEach(task => addTaskToDOM(task));
}

// 📝 Update task text in local storage
function updateTaskText(oldText, newText) {
  const tasks = getTasksFromLocalStorage();
  const index = tasks.findIndex(t => t.text === oldText);
  if (index !== -1) {
    tasks[index].text = newText;
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
}

// ✅ Update task completion status
function updateTaskStatus(text, completed) {
  const tasks = getTasksFromLocalStorage();
  const index = tasks.findIndex(t => t.text === text);
  if (index !== -1) {
    tasks[index].completed = completed;
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
}

// 🗑️ Delete a task from local storage
function deleteTaskFromLocalStorage(text) {
  let tasks = getTasksFromLocalStorage();
  tasks = tasks.filter(t => t.text !== text);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
