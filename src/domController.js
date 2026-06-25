import { todoManager } from './todoManager.js';
import { Todo } from './todo.js';

export function renderApp() {
    const content = document.querySelector("#content");
    content.innerHTML = ""; // Wipe previous view

    // Layout Containers
    const sidebar = document.createElement("aside");
    const main = document.createElement("main");

    // --- SIDEBAR SECTION ---
    const smartHeading = document.createElement("h3");
    smartHeading.textContent = "Filters";
    sidebar.appendChild(smartHeading);

    const todayBtn = document.createElement("button");
    todayBtn.textContent = "📅 Today";
    if (todoManager.currentView === 'today') todayBtn.classList.add("active");
    todayBtn.addEventListener("click", () => {
        todoManager.currentView = 'today';
        renderApp();
    });
    sidebar.appendChild(todayBtn);

    const projectHeading = document.createElement("h3");
    projectHeading.textContent = "Projects";
    sidebar.appendChild(projectHeading);

    // Loop through and render projects
    todoManager.projects.forEach((proj, idx) => {
        const projBtn = document.createElement("button");
        projBtn.textContent = proj.name;
        if (todoManager.currentView === 'project' && idx === todoManager.currentProjectIndex) {
            projBtn.classList.add("active");
        }
        projBtn.addEventListener("click", () => {
            todoManager.currentView = 'project';
            todoManager.currentProjectIndex = idx;
            renderApp();
        });
        sidebar.appendChild(projBtn);
    });

    // --- MAIN TASK DISPLAY SECTION ---
    const currentTitle = document.createElement("h1");
    currentTitle.textContent = todoManager.currentView === 'today'
        ? "Tasks Due Today"
        : todoManager.projects[todoManager.currentProjectIndex].name;
    main.appendChild(currentTitle);

    // Task input form (Only visible when viewing a normal project list)
    if (todoManager.currentView === 'project') {
        const form = document.createElement("form");
        form.innerHTML = `
            <input type="text" id="task-title" placeholder="New Task..." required />
            <input type="date" id="task-date" required />
            <button type="submit">Add</button>
        `;
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const title = document.querySelector("#task-title").value;
            const date = document.querySelector("#task-date").value;

            const newTodo = new Todo(title, "No description", date, "Medium");
            todoManager.projects[todoManager.currentProjectIndex].addTodo(newTodo);
            todoManager.saveToLocalStorage();
            renderApp();
        });
        main.appendChild(form);
    }

    // List out the current active tasks list
    const taskList = document.createElement("ul");
    const activeTodos = todoManager.getActiveTodos();

    activeTodos.forEach(todo => {
        const li = document.createElement("li");
        li.className = `task-item priority-${todo.priority.toLowerCase()}`;
        if (todo.complete) li.classList.add("completed");

        li.innerHTML = `
            <input type="checkbox" ${todo.complete ? "checked" : ""} />
            <span>${todo.title} (${todo.dueDate})</span>
        `;

        // Checkbox click listener
        li.querySelector("input").addEventListener("change", () => {
            todo.toggleComplete();
            todoManager.saveToLocalStorage();
            renderApp();
        });

        taskList.appendChild(li);
    });

    main.appendChild(taskList);
    content.appendChild(sidebar);
    content.appendChild(main);
}