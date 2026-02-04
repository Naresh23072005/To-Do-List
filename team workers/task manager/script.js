let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const form = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

const error = document.getElementById("error");

const stats = {
  total: document.getElementById("totalCount"),
  done: document.getElementById("doneCount"),
  pending: document.getElementById("pendingCount"),
};

const searchInput = document.getElementById("searchInput");
const filterStatus = document.getElementById("filterStatus");
const filterPriority = document.getElementById("filterPriority");

const modal = document.getElementById("editModal");

let editingId = null;

// -----------------

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function today() {
  return new Date().toISOString().split("T")[0];
}

// -----------------

form.addEventListener("submit", e => {
  e.preventDefault();

  const title = title.value = document.getElementById("title").value.trim();
  const desc = document.getElementById("description").value;
  const date = document.getElementById("dueDate").value;
  const priority = document.getElementById("priority").value;

  if (!title) {
    error.textContent = "Title is required!";
    return;
  }

  if (date && date < today()) {
    error.textContent = "Due date cannot be in the past!";
    return;
  }

  error.textContent = "";

  tasks.push({
    id: Date.now(),
    title,
    desc,
    date,
    priority,
    completed: false
  });

  save();
  render();
  form.reset();
});

// -----------------

function render() {
  taskList.innerHTML = "";

  const query = searchInput.value.toLowerCase();

  let filtered = tasks.filter(t =>
    t.title.toLowerCase().includes(query) &&
    (filterStatus.value === "all" ||
      (filterStatus.value === "completed" && t.completed) ||
      (filterStatus.value === "pending" && !t.completed)) &&
    (filterPriority.value === "all" || t.priority === filterPriority.value)
  );

  filtered.forEach(task => {
    const li = document.createElement("li");
    li.className = "task";

    if (task.completed) li.classList.add("completed");
    if (task.date && task.date < today()) li.classList.add("overdue");

    li.innerHTML = `
      <h3>${task.title}</h3>
      <small>${task.date || "No due date"} • ${task.priority}</small>
      <p>${task.desc}</p>

      <div class="actions">
        <button class="complete">✔</button>
        <button class="edit">✏</button>
        <button class="delete">🗑</button>
      </div>
    `;

    li.querySelector(".complete").onclick = () => {
      task.completed = !task.completed;
      save();
      render();
    };

    li.querySelector(".delete").onclick = () => {
      tasks = tasks.filter(t => t.id !== task.id);
      save();
      render();
    };

    li.querySelector(".edit").onclick = () => openEdit(task);

    taskList.appendChild(li);
  });

  stats.total.textContent = tasks.length;
  stats.done.textContent = tasks.filter(t => t.completed).length;
  stats.pending.textContent = tasks.filter(t => !t.completed).length;
}

// -----------------

function openEdit(task) {
  editingId = task.id;

  modal.classList.remove("hidden");

  editTitle.value = task.title;
  editDesc.value = task.desc;
  editDate.value = task.date;
  editPriority.value = task.priority;
}

cancelEdit.onclick = () => modal.classList.add("hidden");

saveEdit.onclick = () => {
  const t = tasks.find(t => t.id === editingId);

  if (!t) return;

  if (!editTitle.value.trim()) return alert("Title required");

  t.title = editTitle.value;
  t.desc = editDesc.value;
  t.date = editDate.value;
  t.priority = editPriority.value;

  save();
  modal.classList.add("hidden");
  render();
};

// -----------------

[searchInput, filterStatus, filterPriority].forEach(el =>
  el.addEventListener("input", render)
);

render();
