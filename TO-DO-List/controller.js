import  {todoService}  from "./service.js";



export const controller = {

    async getTasks(req, res) {
        const data = await todoService.getAllTodos();
        send(res, 200, data);
    },

};
