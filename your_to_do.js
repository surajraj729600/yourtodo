const input = document.querySelector(".task_input input");
const addButton = document.querySelector(".add_btn");
const taskList = document.querySelector(".taskList");

let tasks = [];

function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        taskList.innerHTML += `
        <div class="taskBox">
            <div class="task_com">
                <input type="checkbox">
                <span>${task}</span>
            </div>
            <div class="btn_close" onclick="deleteTask(${index})">
                <ion-icon name="close-outline"></ion-icon>
            </div>
        </div>
        `;
    });
}

addButton.addEventListener("click", () => {
    if (input.value.trim() === "") return;

    tasks.push(input.value);
    input.value = "";
    renderTasks();
});

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}
