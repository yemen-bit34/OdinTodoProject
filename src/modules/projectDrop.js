
export function droplist(projects){
    const dropDown = document.getElementById("todo-project");
    dropDown.innerHTML = "";

    projects.forEach((project,index) => {
        const option = document.createElement("option");
        option.value = index;
        option.textContent = project.name;
        dropDown.appendChild(option)
    });
}