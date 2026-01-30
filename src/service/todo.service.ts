import ToDoModel from "../schema/todo.schema";
export class ToDoService{

    createTask(){};
    async getTask(){
        const task = ToDoModel.find();
        return task;  

    };
    updateTask(){};
    deleteTask(){};

}