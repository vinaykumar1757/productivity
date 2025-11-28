
import { controller } from "./controller.js";
import {Router} from "express";

const router = Router();

router.get("/tasks", controller.getTasks);
export default router;
