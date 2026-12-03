const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const todoList = document.querySelector("#todo-list");

todoForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const taskText = todoInput.value.trim();

    if (!taskText) {
        return;
    }

    const listItem = document.createElement("li");
    listItem.className = "todo-item";
    listItem.textContent = taskText;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.addEventListener("click", () => listItem.remove());

    listItem.appendChild(removeButton);
    todoList.appendChild(listItem);
    todoInput.value = "";
    todoInput.focus();
});