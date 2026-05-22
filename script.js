const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll("[data-filter]");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter = "all") {

  taskList.innerHTML = "";

  let filteredTasks = tasks.filter(task => {

    if (filter === "active") {
      return !task.completed;
    }

    if (filter === "completed") {
      return task.completed;
    }

    return true;

  });

  filteredTasks.forEach((task, index) => {

    const li = document.createElement("li");

    if (task.completed) {
      li.classList.add("completed");
    }

    li.innerHTML = `
      <span>${task.text}</span>

      <div class="task-buttons">

        <button class="complete-btn">
          ✓
        </button>

        <button class="edit-btn">
          Edit
        </button>

        <button class="delete-btn">
          Delete
        </button>

      </div>
    `;

    const completeBtn = li.querySelector(".complete-btn");
    const editBtn = li.querySelector(".edit-btn");
    const deleteBtn = li.querySelector(".delete-btn");

    completeBtn.addEventListener("click", () => {

      task.completed = !task.completed;

      saveTasks();

      renderTasks(filter);

    });

    editBtn.addEventListener("click", () => {

      const newText = prompt("Edit task:", task.text);

      if (newText !== null && newText.trim() !== "") {

        task.text = newText;

        saveTasks();

        renderTasks(filter);

      }

    });

    deleteBtn.addEventListener("click", () => {

      tasks.splice(index, 1);

      saveTasks();

      renderTasks(filter);

    });

    taskList.appendChild(li);

  });

}

addTaskBtn.addEventListener("click", () => {

  const text = taskInput.value.trim();

  if (text === "") return;

  tasks.push({
    text: text,
    completed: false
  });

  saveTasks();

  renderTasks();

  taskInput.value = "";

});

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    const filter = button.dataset.filter;

    renderTasks(filter);

  });

});

renderTasks();