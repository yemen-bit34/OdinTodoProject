import "./styles/styles.css";
import { Project } from './modules/project.js';
import { renderProjects,setupForms } from "./modules/dom.js";
import { droplist } from "./modules/projectDrop.js";
import {getFromLocalStorage} from "./modules/localStorage.js"

let projects = getFromLocalStorage();
if(!projects){
    const defaultProject = new Project ("Today's Tasks", "Tasks to do today");
    projects = [defaultProject];
}


const projectsContainer = document.getElementById("projects-container");
renderProjects(projects, projectsContainer);
droplist(projects) //dropdown updates with the new project
setupForms(projects, projectsContainer);
