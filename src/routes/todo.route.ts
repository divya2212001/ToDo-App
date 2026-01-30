import {Router} from "express";
import { ToDoController } from "../controllers/todo.controller";

const router=Router();
const toDoController=new ToDoController();

router.get("/tasks",toDoController.getTasks);

export default router;