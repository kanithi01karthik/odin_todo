import { TodoItem, TodoList, Project } from ".schema.js";
import { saveToLocalStorage, loadFromLocalStorage } from "./localStorage.js";

export function addProject(Project) {
  let storageObject = loadFromLocalStorage();
  storageObject.projects.push(Project);
  saveToLocalStorage(storageObject);
}
export function addTodoList(TodoList) {
  let storageObject = loadFromLocalStorage();
  storageObject.projects.forEach((project) => {
    if (project.id === TodoList.whichProject) {
      project.TodoItems.push(TodoList);
    }
  });
  saveToLocalStorage(storageObject);
}
export function addTodoItem(TodoItem) {
  let storageObject = loadFromLocalStorage();
  storageObject.projects.forEach((project) =>
    project.todoLists.forEach((todoList) => {
      if (todoList.id === TodoItem.whichList) {
        todoList.todoItems.push(TodoItem);
      }
    }),
  );
  saveToLocalStorage(storageObject);
}
export function removeProject(Project) {
  let storageObject = loadFromLocalStorage();
  storageObject.projects = storageObject.projects.filter(
    (project) => project.id !== Project.id,
  );
  saveToLocalStorage(storageObject);
}
export function removeTodoList(TodoList) {
  let storageObject = loadFromLocalStorage();
  storageObject.projects.forEach((project) => {
    if (project.id === TodoList.whichProject) {
      project.todoLists = project.todoLists.filter(
        (todoList) => todoList.id !== TodoList.id,
      );
    }
  });
  saveToLocalStorage(storageObject);
}
export function removeTodoItem(TodoItem) {
  let storageObject = loadFromLocalStorage();
  storageObject.projects.forEach((project) =>
    project.todoLists.forEach((todoList) => {
      if (todoList.id === TodoItem.whichList) {
        todoList.todoItems = todoList.todoItems.filter(
          (todoItem) => todoItem.id !== TodoItem.id,
        );
      }
    }),
  );
  saveToLocalStorage(storageObject);
}
