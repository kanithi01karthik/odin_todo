import { v4 } from "uuid";
export class TodoItem {
  constructor(
    whichList,
    title,
    description,
    dueDate,
    priority,
    isCompleted = false,
  ) {
    this.whichList = whichList.id;
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
    this.isCompleted = isCompleted;
  }

  log() {
    return {
      whichList: this.whichList,
      title: this.title,
      description: this.description,
      dueDate: this.dueDate,
      priority: this.priority,
      isCompleted: this.isCompleted,
    };
  }
}

export class TodoList {
  constructor(whichProject, title, description) {
    this.whichProject = whichProject.id;
    this.id = v4();
    this.title = title;
    this.description = description;
    this.todoItems = [];
  }
  log() {
    return {
      whichProject: this.whichProject,
      id: this.id,
      title: this.title,
      description: this.description,
    };
  }
}

export class Project {
  constructor(title, description) {
    this.id = v4();
    this.title = title;
    this.description = description;
    this.todoLists = [];
  }
  log() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
    };
  }
}
