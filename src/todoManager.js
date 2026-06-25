import { Project } from './project.js';
import { Todo } from './todo.js';

class TodoManger {
    constructor() {
        this.projects = [];
        this.addProject("Default");

        saveToLocalStorage() {
            localStorage.setItem('todoData', JSON.stringify(this.projects));
        };

        const savedDate = localStorage.getItem('todoData');

        if (savedData) {
            const rawProjects = JSON.parse(savedData);

            this.projects = rawProjects.map(rawProj => {
                const structuralProject = new Project(rawProj.name);

                rawProj.todos.forEach(rawToDo => {
                    const realTodo = new Todo(rawToDo.title, rawTodo.description, rawTodo.dueDate, rawTodo.priority);
                    realTodo.complete = rawTodo.complete;

                    structuralProject.addTodo(realTodo);
                });

                return structuralProject;
            });
        }

        else {
            this.projects = [];
            this.addProject('Default');
        }

    }

    addProject(name) {
        const newProject = new Project(name);
        this.projects.push(newProject);
        return newProject;
    }

    getProjects() {
        return this.projects;
    }
}

export const todoManager = new todoManager();