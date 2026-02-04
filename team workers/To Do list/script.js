const form = document.getElementById("taskForm");
const titleInput = document.getElementById("title");
const descInput = document.getElementById("description");
const dateInput = document.getElementById("dueDate");
const taskList = document.getElementById("taskList");
const error = document.getElementById("error");

let tasks = [];

// Submit Form
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const title = titleInput.value.trim();
  
  const description = descInput.value;
  const dueDate = dateInput.value;

  const today = new Date().toISOString().split("T")[0];

  // Validation
  if (title === "") {
    error.textContent = " Title cannot be empty";
    return;
  }

  if (dueDate < today) {
    error.textContent = " Due date cannot be in the past";
    return;
  }

  error.textContent = "";

  const task = {
    id: Date.now(),
    title,
    description,
    dueDate,
  };

  tasks.push(task);
  renderTasks();
  form.reset();
});

// Display Tasks
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = "task";

    li.innerHTML = `
      <strong>${task.title}</strong><br>
      ${task.description}<br>
       ${task.dueDate}<br><br>

      <button class="edit">Edit</button>
      <button class="delete">Delete</button>
    `;

    // Delete
    li.querySelector(".delete").addEventListener("click", () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      renderTasks();
    });

    // Edit
    li.querySelector(".edit").addEventListener("click", () => {
      titleInput.value = task.title;
      descInput.value = task.description;
      dateInput.value = task.dueDate;

      tasks = tasks.filter((t) => t.id !== task.id);
      renderTasks();
    });

    taskList.appendChild(li);
  });
}
