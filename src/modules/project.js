export class Project {
    constructor(name,description){
        this.name = name;
        this.description = description;
        this.todos = [];
    }
    addTodo(todo){
        //add todo to the project
        this.todos.push(todo);
        console.log("Todo Added Successfully...",todo)

    }
    rmvTodo(todo){
    this.todos = this.todos.filter(t=>t !== todo);
    }
    getTodos(){
        return this.todos
    }
}