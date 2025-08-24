
import { createDeleteHandler } from "./buttonHandler"; 
import { CreateTodo } from "./todo";
import { Project } from "./project";
import { droplist } from "./projectDrop";
import { savelocalStorage } from "./localStorage";
export function renderProjects(projects, container) {
    container.innerHTML = ""; // Clear container

    projects.forEach((project, projectIndex) => {
        const projectDiv = document.createElement("div");
        projectDiv.classList.add("project");

        // Project Title
        const projectTitle = document.createElement("h2");
        projectTitle.textContent = project.name;
        projectDiv.appendChild(projectTitle);

        // Project Delete Button
        const deleteProjectBtn = document.createElement("button");
        deleteProjectBtn.textContent = "Delete Project";
        deleteProjectBtn.classList.add("deleteBtn");
        deleteProjectBtn.addEventListener("click", () => {
            projects.splice(projectIndex, 1);       // Remove project
            savelocalStorage(projects);             // Update localStorage
            droplist(projects);                     // Update dropdown
            renderProjects(projects, container);    // Re-render
        });
        projectDiv.appendChild(deleteProjectBtn);

        // Todo List
        const todoList = document.createElement("ul");

        project.getTodos().forEach(todo => {
            const todoItem = document.createElement("li");
            const mainLine = document.createElement("div");

            // Checkbox
            const checkBox = document.createElement("input");
            checkBox.type = "checkbox";
            checkBox.checked = todo.complete;
            checkBox.addEventListener("change", () => {
                todo.toggleComplete();
                savelocalStorage(projects);
                renderProjects(projects, container);
            });

            // Todo Text
            const todoText = document.createElement("span");
            todoText.textContent = `${todo.title} - ${todo.dueDate} - ${todo.priority}`;
            todoText.style.cursor = "pointer";
            todoText.addEventListener("click", () => {
                todo.expanded = !todo.expanded;
                renderProjects(projects, container);
            });

            // Expanded Details
            if (todo.expanded) {
                const detailsDiv = document.createElement("div");
                detailsDiv.innerHTML = `<p>Description: ${todo.description}</p>`;
                todoItem.appendChild(detailsDiv);
            }

            // Completed style
            if (todo.complete) {
                todoText.style.textDecoration = "line-through";
                todoText.style.color = "gray";
            }

            // Todo Delete Button
            const deleteTodoBtn = document.createElement("button");
            deleteTodoBtn.textContent = "Delete";
            deleteTodoBtn.classList.add("deleteBtn");
            deleteTodoBtn.addEventListener(
                "click",
                createDeleteHandler(todo, project, projects, container, renderProjects)
            );

            // Append elements in order
            mainLine.appendChild(checkBox);
            mainLine.appendChild(todoText);
            mainLine.appendChild(deleteTodoBtn);
            todoItem.appendChild(mainLine);
            todoList.appendChild(todoItem);
        });

        projectDiv.appendChild(todoList);
        container.appendChild(projectDiv);
    });
}



// 2. ربط الـ Forms مع المنطق

export function setupForms(projects, container) { //separate it later 
    // form إضافة مشروع
    const projectForm = document.getElementById("add-project-form");
    projectForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("project-name").value;
        const desc = document.getElementById("project-desc").value;

        const newProject = new Project(name, desc);
        projects.push(newProject);

        savelocalStorage(projects)//save to ls after adding projects

        renderProjects(projects, container);
        droplist(projects); // ← 
        projectForm.reset();
    });

    // form إضافة Todo (على أول مشروع مؤقتاً)
    const todoForm = document.getElementById("add-todo-form");
    todoForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const title = document.getElementById("todo-title").value;
          const desc = document.getElementById("todo-desc").value;
          const dueDate = document.getElementById("todo-dueDate").value;
          const priority = document.getElementById("todo-priority").value;

          const newTodo = new CreateTodo(title, desc, dueDate, priority);
        const selectedIndex = document.getElementById("todo-project").value; // This gets the value
        projects[selectedIndex].addTodo(newTodo);

        savelocalStorage(projects)//save to ls after adding todos

        renderProjects(projects, container);
        todoForm.reset();
    });
}
