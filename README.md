# Todo List

A dynamic, modern Single-Page Application (SPA) built as part of The Odin Project curriculum. This application demonstrates advanced JavaScript patterns, strict Separation of Concerns, object re-hydration, and a modular development pipeline bundled with Webpack.

## 🚀 Features

- **Project Organization:** Group tasks into discrete project categories (e.g., Default, Work, Personal).
- **Smart Date Filtering:** Dynamically isolates and identifies tasks due *Today* across all projects using `date-fns`.
- **Data Persistence:** Automatically serializes application state into `localStorage` via JSON and re-hydrates plain objects back into live Class instances upon reload.
- **Dynamic UI Rendering:** Features a completely clear workspace built dynamically via DOM manipulation scripts instead of raw HTML sheets.
- **Priority Indicators:** Tasks are styled with distinctive color-coded priority markers (High, Medium, Low).

## 🛠️ Architecture & Concepts Applied

This project focuses heavily on **Object-Oriented Programming (OOP) Principles** and clean system design:

- **Encapsulation:** The `Todo` and `Project` modules bundle state properties and logic methods together inside clean class blueprints.
- **Separation of Concerns (MVC-lite):** The data storage layer (`todoManager.js`) remains completely separate from the UI rendering layer (`domController.js`).
- **Data Serialization & Re-hydration:** Overcomes the limitation of `JSON.parse()` by manually passing reconstructed text records back through factory constructors to restore instance methods (like `.toggleComplete()`).

## 📦 Tech Stack

- **Language:** JavaScript (ES6+ Modules)
- **Styling:** CSS3 (Grid & Flexbox Layouts)
- **Bundler:** Webpack 5
- **Dependencies:** `date-fns` (Date utility library)