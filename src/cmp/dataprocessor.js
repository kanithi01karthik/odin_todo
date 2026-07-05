import { TodoItem, TodoList, Project } from "./schema.js";
import {
  setStorage as saveToLocalStorage,
  getStorage as loadFromLocalStorage,
} from "./storageprocessor.js";

let cachedStorage = loadFromLocalStorage();

if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key === "17a039b7-e6e8-4750-b439-5cf93fbc33de") {
      cachedStorage = loadFromLocalStorage();
    }
  });
}

export function saveState() {
  saveToLocalStorage(cachedStorage);
}

export function getProjects() {
  return cachedStorage.projects;
}

export function getTodoLists(Project) {
  const project = cachedStorage.projects.find((p) => p.id === Project.id);
  return project && project.todoLists.length > 0 ? project.todoLists : null;
}

export function getTodoItems(TodoList) {
  for (const project of cachedStorage.projects) {
    const todoList = project.todoLists.find((list) => list.id === TodoList.id);
    if (todoList) {
      return todoList.todoItems.length > 0 ? todoList.todoItems : null;
    }
  }
  return null;
}

export function addProject(Project) {
  cachedStorage.projects.push(Project);
  saveToLocalStorage(cachedStorage);
}

export function addTodoList(TodoList) {
  cachedStorage.projects.forEach((project) => {
    if (project.id === TodoList.whichProject) {
      project.todoLists.push(TodoList);
    }
  });
  saveToLocalStorage(cachedStorage);
}

export function addTodoItem(TodoItem) {
  cachedStorage.projects.forEach((project) =>
    project.todoLists.forEach((todoList) => {
      if (todoList.id === TodoItem.whichList) {
        todoList.todoItems.push(TodoItem);
      }
    })
  );
  saveToLocalStorage(cachedStorage);
}

export function removeProject(Project) {
  cachedStorage.projects = cachedStorage.projects.filter(
    (project) => project.id !== Project.id
  );
  saveToLocalStorage(cachedStorage);
}

export function removeTodoList(TodoList) {
  cachedStorage.projects.forEach((project) => {
    if (project.id === TodoList.whichProject) {
      project.todoLists = project.todoLists.filter(
        (todoList) => todoList.id !== TodoList.id
      );
    }
  });
  saveToLocalStorage(cachedStorage);
}

export function removeTodoItem(TodoItem) {
  cachedStorage.projects.forEach((project) =>
    project.todoLists.forEach((todoList) => {
      if (todoList.id === TodoItem.whichList) {
        todoList.todoItems = todoList.todoItems.filter(
          (todoItem) => todoItem.id !== TodoItem.id
        );
      }
    })
  );
  saveToLocalStorage(cachedStorage);
}
