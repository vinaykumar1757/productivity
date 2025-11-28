import { service } from "./service.js";

function getBody(req) {
    return new Promise(resolve => {
        let body = "";
        req.on("data", c => body += c);
        req.on("end", () => resolve(JSON.parse(body || "{}")));
    });
}

function send(res, status, data) {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data));
}

export const controller = {
    async getTasks(req, res) {
        send(res, 200, service.getAll());
    },

    async addTask(req, res) {
        const body = await getBody(req);
        const task = service.add(body);
        send(res, 201, task);
    },

    async updateTask(req, res) {
        const body = await getBody(req);
        const updated = service.update(req.taskId, body);

        if (!updated)
            return send(res, 404, { message: "Task not found" });

        send(res, 200, updated);
    },

    async deleteTask(req, res) {
        const deleted = service.delete(req.taskId);

        if (!deleted)
            return send(res, 404, { message: "Task not found" });

        send(res, 200, deleted);
    }
};
