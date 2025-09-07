import "dotenv/config";
import express from "express";
import cors from "cors";
import {router} from "./routes"
import {pool,tryConnection} from "./config/mysql_connection"
import bodyParser from "body-parser";

const PORT = process.env.PORT || 3002;
const app = express();
app.use(cors());
app.use(express.json());
app.use(router);
app.use(bodyParser.json())
tryConnection()

app.listen(PORT , () => {
    console.log(`***APLICACION CORRIENDO EN PUERTO ${PORT}***`);
    
})
