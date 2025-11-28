import url from "url";
import { controller } from "./controller.js";

export const router = async (req, res) => {
    const parsed = url.parse(req.url, true);
    const method = req.method;
    const path = parsed.pathname;

    if (method === "POST" && path === "/timer/start")
        return controller.startTimer(req, res);

    if (method === "POST" && path === "/timer/stop")
        return controller.stopTimer(req, res);

    if (method === "POST" && path === "/timer/pause")
        return controller.pauseTimer(req, res);

    if (method === "POST" && path === "/timer/resume")
        return controller.resumeTimer(req, res);

    if (method === "GET" && path === "/timer/status")
        return controller.getStatus(req, res);

    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Route Not Found" }));
};
