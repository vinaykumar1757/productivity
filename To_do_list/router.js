import url from "url";
import { controller } from "./controller.js";

export const router = async (req, res) => {
    const parsed = url.parse(req.url, true);
    const method = req.method;
    const path = parsed.pathname;

    if (method === "GET" && path === "/tasks")
        return controller.getTasks(req, res);

    if (method === "POST" && path === "/tasks")
        return controller.addTask(req, res);

    if (method === "PUT" && path.startsWith("/tasks/")) {
        req.taskId = Number(path.split("/")[2]);
        return controller.updateTask(req, res);
    }

    if (method === "DELETE" && path.startsWith("/tasks/")) {
        req.taskId = Number(path.split("/")[2]);
        return controller.deleteTask(req, res);
    }

    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Route Not Found" }));
};
