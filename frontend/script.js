const apiUrl = "http://localhost:5000/tasks";
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

async function fetchTasks() {
  const res = await fetch(apiUrl);
  const data = await res.json();
  renderTasks(data);
}

async function addTask() {
  const title = taskInput.value.trim();
  if (!title) return;
  await fetch(apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  });
  taskInput.value = "";
  fetchTasks();
}

async function toggleComplete(id, completed) {
  await fetch(`${apiUrl}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed: !completed })
  });
  fetchTasks();
}

async function deleteTask(id) {
  await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
  fetchTasks();
}

function renderTasks(tasks) {
  taskList.innerHTML = "";
  tasks.forEach(task => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";
    li.innerHTML = `
      <span onclick="toggleComplete('${task._id}', ${task.completed})">${task.title}</span>
      <button onclick="deleteTask('${task._id}')">❌</button>
    `;
    taskList.appendChild(li);
  });
}

addBtn.addEventListener("click", addTask);
fetchTasks();
