//* {id,title,isComlited = flase,createdAt} =>
//* todoBox = [{},{},{},{}]
//
const todoInput = document.querySelector(".todo-input");
const todoForm = document.querySelector(".todo-form");
const todoList = document.querySelector(".todolist");
const selectedFilter = document.querySelector(".filter-todos");
let filteredValue = "all";

// event
todoForm.addEventListener("submit", add);
selectedFilter.addEventListener("change", (e) => {
  filteredValue = e.target.value;
  filter();
});

document.addEventListener("DOMContentLoaded", () => {
  const todos = getLoaclTodos();
  createTodo(todos);
});

// function
function add(e) {
  e.preventDefault();
  const newTodo = {
    id: Date.now(),
    title: todoInput.value,
    createdAt: new Date().toISOString(),
    isComplited: false,
  };

  if (!todoInput.value == "") {
    todoInput.value = "";
    saveTodos(newTodo);
    filter();
  }
}

function createTodo(todos) {
  let result = "";
  todos.forEach((todo) => {
    result += `<li class="todo ">
            <p class="todo__title ${todo.isComplited && "completed"}">${
      todo.title
    }</p>
            <span class="todo__createdAt">${new Date(
              todo.createdAt
            ).toLocaleDateString("fa-IR")}</span>
            <button class="todo__check" data-todo-id = ${
              todo.id
            }  ><i class=" far fa-check-square"></i></button>
            <button  class="todo__remove" data-todo-id = ${
              todo.id
            }><i class=" far fa-trash-alt"></i></button>
          </li>`;
  });
  todoList.innerHTML = result;

  const removeTodos = document.querySelectorAll(".todo__remove");
  removeTodos.forEach((btn) => btn.addEventListener("click", deleteTodo));

  const checkBtns = document.querySelectorAll(".todo__check");
  checkBtns.forEach((btn) => btn.addEventListener("click", checkTodo));
}

function deleteTodo(e) {
  let todoBox = getLoaclTodos();
  const deletdId = +e.target.dataset.todoId;
  const todo = document.querySelectorAll(".todo");
  todo.forEach((t) => {
    const wantedBtn = +t.querySelector(".todo__remove").dataset.todoId;
    wantedBtn === deletdId ? t.classList.add("leave") : wantedBtn;
  });

  setTimeout(() => {
    todoBox = todoBox.filter((t) => t.id !== deletdId);
    saveAllTodos(todoBox);
    filter();
  }, 200);
}

function checkTodo(e) {
  const todoBox = getLoaclTodos();
  const todoId = +e.target.dataset.todoId;
  const todo = todoBox.find(({ id }) => id === todoId);
  todo.isComplited = !todo.isComplited;
  saveAllTodos(todoBox);
  filter();
}

function filter() {
  const todoBox = getLoaclTodos();
  switch (filteredValue) {
    case "all": {
      createTodo(todoBox);
      break;
    }
    case "completed": {
      const filter = todoBox.filter((t) => t.isComplited);
      createTodo(filter);
      break;
    }
    case "uncompleted": {
      const filter = todoBox.filter((t) => !t.isComplited);
      createTodo(filter);
      break;
    }
    default:
      break;
  }
}

// local storage
function getLoaclTodos() {
  const saveTodos = JSON.parse(localStorage.getItem("todos")) || [];
  return saveTodos;
}

function saveTodos(todo) {
  const saveTodos = getLoaclTodos();
  saveTodos.push(todo);
  localStorage.setItem("todos", JSON.stringify(saveTodos));
  return saveTodos;
}

function saveAllTodos(todos) {
  localStorage.setItem("todos", JSON.stringify(todos));
}
