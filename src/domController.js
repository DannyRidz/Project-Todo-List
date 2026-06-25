import { todoManager } from "./todoManager.js";

export function renderApp() {
    const content = document.querySelector(#content);
    content.innerHTML = ''

    const sidebar = document.createElement('aside');
    const mainDisplay = document.createElement('main');

    const projects = todoManager.getProjects();
    projects.forEach(project => {
        const projectBtn = document.createElement('button');
        projectBtn.textContent = project.name;
        sidebar.appendChild(projectBtn);
    });

    content.appendChild(sidebar);
    content.appendChild(mainDisplay);
}