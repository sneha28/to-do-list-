// get saved tasks or create empty list
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// show tasks on screen
function showTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach(function(task, index) {
    let li = document.createElement("li");

    // if completed → add line
    if (task.done) {
      li.style.textDecoration = "line-through"; 
    }

    li.innerHTML = `
      ${task.text}
      <button onclick="completeTask(${index})">✔️</button>
      <button onclick="removeTask(${index})">❌</button>
    `;

    list.appendChild(li);
  });

  // save tasks
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// add new task
function addTask() {
  let input = document.getElementById("taskInput");
  let text = input.value;

  if (text === "") return;

  tasks.push({ text: text, done: false });

  input.value = "";
  showTasks();
}

// delete task
function removeTask(index) {
  tasks.splice(index, 1);
  showTasks();
}

// mark complete
function completeTask(index) {
  tasks[index].done = !tasks[index].done;
  showTasks();
}

// load tasks when page opens
showTasks();