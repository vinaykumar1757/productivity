
import router  from "./router.js";
import express from "express";

const app = express();

app.use(express.json());
app.use("/todo", router);


app.listen(5000, () => {
    console.log("PostgreSQL Todo backend running at http://localhost:5000/");

});


