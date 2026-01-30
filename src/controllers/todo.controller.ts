import { ToDoService } from "../service/todo.service";
import Router from "express";

const router=Router();
const toDoService=new ToDoService();

router.get("/task",toDoService.getTask);

