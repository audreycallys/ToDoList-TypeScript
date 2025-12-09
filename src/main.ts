import "./style.css";

const input = document.getElementById("todoInput") as HTMLInputElement;
const addBtn = document.getElementById("addBtn") as HTMLButtonElement;
const listContainer = document.getElementById("todoList") as HTMLDivElement;
const clearAllBtn = document.getElementById("clearAllBtn") as HTMLButtonElement;
const errorMessage = document.getElementById("errorMessage") as HTMLDivElement;

let todos: any[] = [];

function addTodo() {
  const text = input.value.trim();
  if (text === "") {
    showError("Input cannot be empty!");
    return;
  }
  todos.push({ id: Date.now(), text: text, completed: false });
  input.value = "";
  save();
  render();
}

function deleteTodo(id: number) {
  if (confirm("Are you sure you want to delete this?")) {
    todos = todos.filter((todo) => todo.id !== id);
    save();
    render();
  }
}

function toggleTodo(id: number) {
  for (let i = 0; i < todos.length; i++) {
    if (todos[i].id === id) {
      todos[i].completed = !todos[i].completed;
      break;
    }
  }
  save();
  render();
}

function editTodo(id: number, newText: string) {
  const text = newText.trim();
  if (text === "") {
    showError("Text cannot be empty!");
    render();
    return;
  }
  let i = 0;
  while (i < todos.length) {
    if (todos[i].id === id) {
      todos[i].text = text;
      break;
    }
    i++;
  }
  save();
}

function clearAllTodos() {
  if (todos.length === 0) {
    showError("No todos to delete!");
    return;
  }
  if (confirm("Are you sure you want to delete all todos?")) {
    todos = [];
    save();
    render();
    showError("All todos have been deleted!");
  }
}

function render() {
  listContainer.innerHTML = "";
  
  todos.forEach((todo) => {
    const card = document.createElement("div");
    card.className = `todo-item ${todo.completed ? "completed" : ""}`;
    
    const checkbox = document.createElement("div");
    checkbox.className = `todo-checkbox ${todo.completed ? "checked" : ""}`;
    checkbox.onclick = () => toggleTodo(todo.id);
    
    const text = document.createElement("div");
    text.className = "todo-text";
    text.contentEditable = "true";
    text.textContent = todo.text;
    text.onblur = () => editTodo(todo.id, text.textContent || "");
    text.onkeypress = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        text.blur();
      }
    };
    
    const delBtn = document.createElement("button");
    delBtn.className = "delete-btn";
    delBtn.textContent = "Delete";
    delBtn.onclick = () => deleteTodo(todo.id);
    
    card.appendChild(checkbox);
    card.appendChild(text);
    card.appendChild(delBtn);
    listContainer.appendChild(card);
  });

}

function save() {
  localStorage.setItem("myTodos", JSON.stringify(todos));
}

function load() {
  const data = localStorage.getItem("myTodos");
  if (data) todos = JSON.parse(data);
}

function showError(msg: string) {
  errorMessage.textContent = msg;
  errorMessage.classList.add("show");
  setTimeout(() => errorMessage.classList.remove("show"), 3000);
}

addBtn.onclick = addTodo;
input.onkeypress = (e) => {
  if (e.key === "Enter") addTodo();
};
clearAllBtn.onclick = clearAllTodos;

load();
render();