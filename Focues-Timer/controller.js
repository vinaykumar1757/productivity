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

    async startTimer(req, res) {
        const body = await getBody(req);
        const duration = body.duration || 25; // minutes
        const result = service.start(duration);
        send(res, 200, result);
    },

    async stopTimer(req, res) {
        send(res, 200, service.stop());
    },

    async pauseTimer(req, res) {
        send(res, 200, service.pause());
    },

    async resumeTimer(req, res) {
        send(res, 200, service.resume());
    },

    async getStatus(req, res) {
        send(res, 200, service.status());
    }
};
