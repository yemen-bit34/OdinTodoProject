// modules/buttonHandlers.js
import { savelocalStorage } from "./localStorage";
export function createDeleteHandler(todo, project, projects, container, renderFunction) {
    return function() {
        project.rmvTodo(todo);
        savelocalStorage(projects);
        renderFunction(projects, container);
    };
}