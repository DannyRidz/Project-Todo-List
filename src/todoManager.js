import { Project } from './project.js';
import { Todo } from './todo.js';
import { isToday, parseISO } from 'date-fns';

class TodoManager {
    constructor() {
        this.projects = [];
        this.currentProjectIndex = 0;
        this.currentView = 'project'; // Can be 'project' or 'today'

        this.loadFromLocalStorage();
    }

    addProject(name) {
        const newProject = new Project(name);
        this.projects.push(newProject);
        this.saveToLocalStorage();
        return newProject;
    }

    getActiveTodos() {
        if (this.currentView === 'today') {
            // Flatten all todos across all projects into a single array
            let allTodos = [];
            this.projects.forEach(p => allTodos.push(...p.todos));
            // Filter using date-fns
            return allTodos.filter(todo => isToday(parseISO(todo.dueDate)));
        }
        // Otherwise, return the specific active project's todos
        return this.projects[this.currentProjectIndex]?.todos || [];
    }

    saveToLocalStorage() {
        localStorage.setItem("todoData", JSON.stringify(this.projects));
    }

    loadFromLocalStorage() {
        const savedData = localStorage.getItem("todoData");
        if (savedData) {
            const rawProjects = JSON.parse(savedData);
            // Re-hydrate plain objects back into proper Class instances
            this.projects = rawProjects.map(rawProj => {
                const project = new Project(rawProj.name);
                rawProj.todos.forEach(rawTodo => {
                    const todo = new Todo(rawTodo.title, rawTodo.description, rawTodo.dueDate, rawTodo.priority);
                    todo.complete = rawTodo.complete;
                    project.addTodo(todo);
                });
                return project;
            });
        } else {
            this.addProject("Default");
        }
    }
}

export const todoManager = new TodoManager();