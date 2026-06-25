import './style.css';
import { renderApp } from './domController.js';

// Boot up the visual display when the window files are mounted
document.addEventListener("DOMContentLoaded", () => {
    renderApp();
});