let projects = [myProj];

const projectsContainer = document.getElementById('projects-container');

function renderProjects() {
    projectsContainer.innerHTML = ''; // مسح القديم

    projects.forEach(project => {
        const projectDiv = document.createElement('div');
        projectDiv.classList.add('project');

        const projectTitle = document.createElement('h3');
        projectTitle.textContent = project.name;
        projectDiv.appendChild(projectTitle);

        const todosList = document.createElement('ul');
        project.getTodos().forEach(todo => {
            const todoItem = document.createElement('li');
            todoItem.textContent = `${todo.title} - ${todo.dueDate} [${todo.priority}]`;
            todosList.appendChild(todoItem);
        });

        projectDiv.appendChild(todosList);
        projectsContainer.appendChild(projectDiv);
    });
}

// استدعاء العرض لأول مرة
renderProjects();