// Select DOM elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Function to add a task
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create list item
  const li = document.createElement("li");
  li.className = "list-group-item";

  // Task text span
  const span = document.createElement("span");
  span.textContent = taskText;
  li.appendChild(span);

  // Buttons container
  const btnContainer = document.createElement("div");

  // Complete Button
  const completeBtn = document.createElement("button");
  completeBtn.className = "btn btn-success btn-sm me-2";
  completeBtn.textContent = "Complete";
  completeBtn.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  // Edit Button
  const editBtn = document.createElement("button");
  editBtn.className = "btn btn-warning btn-sm me-2";
  editBtn.textContent = "Edit";
  editBtn.addEventListener("click", () => {
    const newTask = prompt("Edit your task:", span.textContent);
    if (newTask !== null && newTask.trim() !== "") {
      span.textContent = newTask.trim();
    }
  });

  // Delete Button
  const deleteBtn = document.createElement("button");
  deleteBtn.className = "btn btn-danger btn-sm";
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  // Append buttons to container
  btnContainer.appendChild(completeBtn);
  btnContainer.appendChild(editBtn);
  btnContainer.appendChild(deleteBtn);

  li.appendChild(btnContainer);

  // Append list item to task list
  taskList.appendChild(li);

  // Clear input
  taskInput.value = "";
}

// Event listener for Add button
addTaskBtn.addEventListener("click", addTask);

// Optional: Add task on pressing Enter
taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});
