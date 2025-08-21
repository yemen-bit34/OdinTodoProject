import "./styles/styles.css";
import { CreateTodo } from './modules/todo.js';
import { Project } from './modules/project.js';

/**
 * create function that creates todo's EFFI||
 */

const defaultProject  = new Project ("Home Tasks", "Tasks to do at home")
const task1 = new CreateTodo("Buy milk", "Get 2 liters", "2025-08-22", "High");
defaultProject .addTodo(task1);

const test1 = defaultProject .getTodos();

console.log(test1);