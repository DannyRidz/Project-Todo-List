import './style.css';
import { todoManager } from './todoManager.js';
import { Todo } from './todo.js';
import { renderApp } from './domController.js';

const defaultProject = todoManager.gerProjects()[0];
const sampleTask = new Todo("Buy Milk", "Need whole milk for cooking", "2026-07-01", "High")
defaultProject.addTodo(sampleTask);

renderApp();