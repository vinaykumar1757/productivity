import http from "http";
import { router } from "./router.js";

const server = http.createServer(async (req, res) => {
    router(req, res);
});

server.listen(5000, () => {
    console.log("Focus Timer server running at http://localhost:5000/");
});
