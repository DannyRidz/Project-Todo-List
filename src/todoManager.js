import { Project } from './project.js';

class TodoManger {
    constructor() {
        this.projects = [];
        this.addProject("Default");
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