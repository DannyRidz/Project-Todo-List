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

function createTodoForm() {
    const form = document.createElement('form');
    form.id = "todo-form";

    form.innerHTML = `
        < input type = "text" id = "form-title" placeholder = "Task Title" required />
        <textarea id="form-desc" placeholder="Description"></textarea>
        <input type="date" id="form-date" required />
        <select id="form-priority">
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
        </select>
        <button type="submit">Save Task</button>
    `

    return form;
}

form.addEventListener('submit', function (event) {
    event.preventDefault();
});

const title = document.querySelector('#form-title').value;
const desc = document.querySelector('#form-desc').value;
const date = document.querySelector('#form-date').value;
const priority = document.querySelector('#form-priority').value;

const userTodo = new Todo(title, desc, date, priority);

activeProject.addTodo(userTodo);

form.reset();
renderApp();