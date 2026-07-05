import {
  getProjects,
  getTodoLists,
  getTodoItems,
  addProject,
  addTodoList,
  addTodoItem,
  removeProject,
  removeTodoList,
  removeTodoItem,
  saveState,
} from "./dataprocessor.js";
import { TodoItem, TodoList, Project } from "./schema.js";

let activeProject = null;
let activeProjectElement = null;

function createProjectDOMElement(project) {
  const item = document.createElement("div");
  item.classList.add("project-item");
  item.dataset.projectId = project.id;

  const titleWrapper = document.createElement("div");
  titleWrapper.classList.add("project-title-wrapper");

  const title = document.createElement("span");
  title.classList.add("project-item-title");
  title.textContent = project.title;

  const desc = document.createElement("span");
  desc.classList.add("project-item-desc");
  desc.textContent = project.description || "No description";

  titleWrapper.appendChild(title);
  titleWrapper.appendChild(desc);
  item.appendChild(titleWrapper);

  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("btn-delete-project");
  deleteBtn.innerHTML = '<span class="icon icon-trash"></span>';
  deleteBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (
      confirm(`Are you sure you want to delete project "${project.title}"?`)
    ) {
      removeProject(project);
      item.remove();

      if (activeProject && activeProject.id === project.id) {
        const remainingProjects = getProjects();
        if (remainingProjects.length > 0) {
          selectProject(remainingProjects[0]);
        } else {
          activeProject = null;
          activeProjectElement = null;
          renderActiveProjectDetails(null);
        }
      }
    }
  });
  item.appendChild(deleteBtn);

  item.addEventListener("click", () => {
    selectProject(project, item);
  });

  return item;
}

function selectProject(project, element = null) {
  if (activeProjectElement) {
    activeProjectElement.classList.remove("active");
  }

  activeProject = project;

  if (element) {
    activeProjectElement = element;
  } else {
    activeProjectElement = document.querySelector(
      `.project-item[data-project-id="${project.id}"]`,
    );
  }

  if (activeProjectElement) {
    activeProjectElement.classList.add("active");
  }

  renderActiveProjectDetails(project);
}

function addNewProjectUI(title, description) {
  const project = new Project(title, description);
  addProject(project);

  const projectListContainer = document.getElementById("projectList");

  const noProjects = document.getElementById("noProjectsMessage");
  if (noProjects) noProjects.remove();

  const newProjectDOM = createProjectDOMElement(project);
  projectListContainer.appendChild(newProjectDOM);

  selectProject(project, newProjectDOM);
}

function renderProjectsList() {
  const container = document.getElementById("projectList");
  container.innerHTML = "";

  const projects = getProjects();
  if (!projects || projects.length === 0) {
    const noProjectsMessage = document.createElement("p");
    noProjectsMessage.id = "noProjectsMessage";
    noProjectsMessage.textContent = "No projects found. Create one!";
    container.appendChild(noProjectsMessage);
    renderActiveProjectDetails(null);
  } else {
    projects.forEach((project) => {
      container.appendChild(createProjectDOMElement(project));
    });
    selectProject(projects[0]);
  }
}

function createTodoItemDOMElement(todoItem, todoList) {
  const item = document.createElement("div");
  item.classList.add("todoItem");
  if (todoItem.isCompleted) {
    item.classList.add("completed");
  }
  item.dataset.itemId = todoItem.id;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.classList.add("todo-item-checkbox");
  checkbox.checked = todoItem.isCompleted;
  checkbox.addEventListener("change", () => {
    todoItem.isCompleted = checkbox.checked;
    if (todoItem.isCompleted) {
      item.classList.add("completed");
    } else {
      item.classList.remove("completed");
    }
    saveState();
  });
  item.appendChild(checkbox);

  const content = document.createElement("div");
  content.classList.add("todo-item-content");

  const title = document.createElement("span");
  title.classList.add("todo-item-title");
  title.textContent = todoItem.title;

  const desc = document.createElement("span");
  desc.classList.add("todo-item-desc");
  desc.textContent = todoItem.description || "No description";

  const meta = document.createElement("div");
  meta.classList.add("todo-item-meta");

  if (todoItem.dueDate) {
    const date = document.createElement("span");
    date.classList.add("todo-item-date");
    date.innerHTML = `
      <span class="icon icon-calendar"></span>
      ${todoItem.dueDate}
    `;
    meta.appendChild(date);
  }

  if (todoItem.priority) {
    const priority = document.createElement("span");
    priority.classList.add(
      "todo-item-priority",
      `priority-${todoItem.priority.toLowerCase()}`,
    );
    priority.textContent = todoItem.priority;
    meta.appendChild(priority);
  }

  content.appendChild(title);
  content.appendChild(desc);
  content.appendChild(meta);
  item.appendChild(content);

  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("btn-delete-item");
  deleteBtn.innerHTML = '<span class="icon icon-trash"></span>';
  deleteBtn.addEventListener("click", () => {
    removeTodoItem(todoItem);
    const container = item.parentElement;
    item.remove();

    if (container && container.querySelectorAll(".todoItem").length === 0) {
      const noItemsMessage = document.createElement("p");
      noItemsMessage.id = "noItemsMessage";
      noItemsMessage.textContent = "No todo items found.";
      container.appendChild(noItemsMessage);
    }
  });
  item.appendChild(deleteBtn);

  return item;
}

function createTodoListDOMElement(todoList) {
  const card = document.createElement("div");
  card.classList.add("todoList");
  card.dataset.listId = todoList.id;

  const header = document.createElement("div");
  header.classList.add("list-header");

  const info = document.createElement("div");
  info.classList.add("list-header-info");

  const title = document.createElement("h3");
  title.textContent = todoList.title;

  const desc = document.createElement("p");
  desc.textContent = todoList.description || "No description";

  info.appendChild(title);
  info.appendChild(desc);
  header.appendChild(info);

  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("btn-delete-list");
  deleteBtn.innerHTML = '<span class="icon icon-trash"></span>';
  deleteBtn.addEventListener("click", () => {
    if (confirm(`Delete the list "${todoList.title}" and all its tasks?`)) {
      removeTodoList(todoList);
      card.remove();

      const grid = document.querySelector(".lists-grid");
      if (grid && grid.querySelectorAll(".todoList").length === 0) {
        const noListsMessage = document.createElement("p");
        noListsMessage.id = "noListsMessage";
        noListsMessage.textContent = "No todo lists found.";
        grid.appendChild(noListsMessage);
      }
    }
  });
  header.appendChild(deleteBtn);
  card.appendChild(header);

  const itemsContainer = document.createElement("div");
  itemsContainer.classList.add("todo-items-container");

  const items = getTodoItems(todoList);
  if (!items || items.length === 0) {
    const noItemsMessage = document.createElement("p");
    noItemsMessage.id = "noItemsMessage";
    noItemsMessage.textContent = "No todo items found.";
    itemsContainer.appendChild(noItemsMessage);
  } else {
    items.forEach((item) => {
      itemsContainer.appendChild(createTodoItemDOMElement(item, todoList));
    });
  }
  card.appendChild(itemsContainer);

  const addItemBtn = document.createElement("button");
  addItemBtn.classList.add("btn-add-item");
  addItemBtn.innerHTML = `
    <span class="icon icon-plus"></span>
    Add Task
  `;
  addItemBtn.addEventListener("click", () => {
    const taskTitle = prompt("Enter task title:");
    if (!taskTitle) return;
    const taskDesc = prompt("Enter task description:");
    const taskDate = prompt("Enter due date (YYYY-MM-DD):");
    let taskPriority = prompt("Enter priority (Low, Medium, High):");
    if (taskPriority) {
      taskPriority =
        taskPriority.charAt(0).toUpperCase() +
        taskPriority.slice(1).toLowerCase();
    }
    if (!["Low", "Medium", "High"].includes(taskPriority)) {
      taskPriority = "Medium";
    }
    addNewTodoItemUI(
      todoList,
      card,
      taskTitle,
      taskDesc,
      taskDate,
      taskPriority,
    );
  });
  card.appendChild(addItemBtn);

  return card;
}

function addNewTodoListUI(project, title, description) {
  const todoList = new TodoList(project, title, description);
  addTodoList(todoList);

  const grid = document.querySelector(".lists-grid");
  const noListsMessage = document.getElementById("noListsMessage");
  if (noListsMessage) noListsMessage.remove();

  const newListDOM = createTodoListDOMElement(todoList);
  grid.appendChild(newListDOM);
}

function addNewTodoItemUI(
  todoList,
  listCard,
  title,
  description,
  dueDate,
  priority,
) {
  const todoItem = new TodoItem(
    todoList,
    title,
    description,
    dueDate,
    priority,
  );
  addTodoItem(todoItem);

  const container = listCard.querySelector(".todo-items-container");
  const noItemsMessage = container.querySelector("#noItemsMessage");
  if (noItemsMessage) noItemsMessage.remove();

  const newItemDOM = createTodoItemDOMElement(todoItem, todoList);
  container.appendChild(newItemDOM);
}

function renderActiveProjectDetails(project) {
  const view = document.getElementById("activeProjectView");
  view.innerHTML = "";

  if (!project) {
    const emptyState = document.createElement("div");
    emptyState.classList.add("empty-state");
    emptyState.innerHTML = `
      <span class="icon icon-folder"></span>
      <h3>No Active Project</h3>
      <p>Select a project from the sidebar, or create a new one to begin managing your tasks.</p>
    `;
    view.appendChild(emptyState);
    return;
  }

  const header = document.createElement("div");
  header.classList.add("project-header");

  const headerDetails = document.createElement("div");
  headerDetails.classList.add("project-header-details");

  const title = document.createElement("h2");
  title.textContent = project.title;

  const desc = document.createElement("p");
  desc.textContent = project.description || "No description";

  headerDetails.appendChild(title);
  headerDetails.appendChild(desc);
  header.appendChild(headerDetails);

  const addListBtn = document.createElement("button");
  addListBtn.id = "addListButton";
  addListBtn.innerHTML = `
    <span class="icon icon-plus"></span>
    Add List
  `;
  addListBtn.addEventListener("click", () => {
    const listTitle = prompt("Enter list title:");
    if (!listTitle) return;
    const listDesc = prompt("Enter list description:");
    addNewTodoListUI(project, listTitle, listDesc);
  });
  header.appendChild(addListBtn);
  view.appendChild(header);

  const grid = document.createElement("div");
  grid.classList.add("lists-grid");

  const lists = getTodoLists(project);
  if (!lists || lists.length === 0) {
    const noListsMessage = document.createElement("p");
    noListsMessage.id = "noListsMessage";
    noListsMessage.textContent =
      "No todo lists found in this project. Create one!";
    grid.appendChild(noListsMessage);
  } else {
    lists.forEach((list) => {
      grid.appendChild(createTodoListDOMElement(list));
    });
  }
  view.appendChild(grid);
}

export function preBuildUI() {
  document.body.innerHTML = "";

  const header = document.createElement("header");
  header.innerHTML = `
    <h1>TaskFlow Pro</h1>
    <div class="header-subtitle">Minimalistic TODO Engine</div>
  `;

  const content = document.createElement("div");
  content.id = "content";

  const leftpane = document.createElement("div");
  leftpane.id = "leftpane";

  const projectButtonHolder = document.createElement("div");
  projectButtonHolder.id = "projectButtonHolder";

  const addProjectButton = document.createElement("button");
  addProjectButton.id = "addProjectButton";
  addProjectButton.innerHTML = `
    <span class="icon icon-plus"></span>
    Add Project
  `;
  addProjectButton.addEventListener("click", () => {
    const projTitle = prompt("Enter project title:");
    if (!projTitle) return;
    const projDesc = prompt("Enter project description:");
    addNewProjectUI(projTitle, projDesc);
  });

  projectButtonHolder.appendChild(addProjectButton);
  leftpane.appendChild(projectButtonHolder);

  const projectList = document.createElement("div");
  projectList.id = "projectList";
  leftpane.appendChild(projectList);

  const rightpane = document.createElement("div");
  rightpane.id = "rightpane";

  const activeProjectView = document.createElement("div");
  activeProjectView.id = "activeProjectView";
  rightpane.appendChild(activeProjectView);

  content.appendChild(leftpane);
  content.appendChild(rightpane);

  const footer = document.createElement("footer");
  footer.textContent =
    "© 2026 TaskFlow Pro Dashboard. Built with clean DOM rendering.";

  document.body.appendChild(header);
  document.body.appendChild(content);
  document.body.appendChild(footer);

  renderProjectsList();
}
