let tasks = [];

const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const counter = document.getElementById("counter");

addBtn.addEventListener("click", addTask);

function addTask() {
    const text = input.value.trim();
    if (text === "") return;

    tasks.push({ name: text, done: false });
    input.value = "";
    render();
}

function render() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        if (task.done) li.classList.add("completed");

        const span = document.createElement("span");
        span.innerText = task.name;

        span.addEventListener("click", () => {
            task.done = !task.done;
            render();
        });

        const del = document.createElement("button");
        del.innerText = "Delete";
        del.addEventListener("click", () => {
            tasks.splice(index, 1);
            render();
        });

        li.appendChild(span);
        li.appendChild(del);
        taskList.appendChild(li);
    });

    counter.innerText = `Tasks: ${tasks.length}`;
}
