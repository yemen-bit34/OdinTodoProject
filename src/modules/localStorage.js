import { Project } from "./project";
import { CreateTodo } from "./todo";

export const savelocalStorage = (projects) =>
{
    localStorage.setItem("projects",JSON.stringify(projects));
}
export const getFromLocalStorage = () => 
{
     const data = localStorage.getItem("projects");
     if(!data) return null;

     const parsedProjects = JSON.parse(data);

    // Rehydrate each project and its todos
    const rehydProjects = parsedProjects.map(p => {
        const proj = new Project(p.name, p.description);
        proj.todos = p.todos.map(t => {
            const todo = new CreateTodo(t.title, t.description, t.dueDate, t.priority);
            todo.complete = t.complete;
            todo.expanded = t.expanded || false;
            return todo;
        });
        return proj;
    });

    return rehydProjects;
}