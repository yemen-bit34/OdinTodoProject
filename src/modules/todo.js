export class CreateTodo {
    //cons to receive valus 
    constructor(title, description, dueDate, priority){
        this.title = title;
        this.description = description;
        this.dueDate = dueDate || new Date();
        this.priority = priority;
        this.complete = false;
        this.expanded = false;
        }
        toggleComplete(){
            this.complete = !this.complete;
        }
        updatePriority(newPer){
            this.priority = newPer;
        }
    }
// let todo = new CreateTodo("Buy milk","get 1L of it","2025\-8\-22","High")
// console.log(todo)
