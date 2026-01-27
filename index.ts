import express,{Express,Request, Response} from "express";
import * as database from "./config/database"
import dotenv from "dotenv"
import clientRoute from "./routes/client/index.route"
const app: Express=express();
const port: number| string=process.env.PORT||4000;

//folder tĩnh -> bên ngoài có thể truy cập vào
app.use(express.static("public"))
//env
dotenv.config()
//database
database.connect();
//Pug
app.set("views","./views");// phan view
app.set("view engine","pug");// cong cu engin la ug
//End pug

//route
clientRoute(app)

app.listen(port, ()=>{
    console.log(`App listening on port ${port}`);
    
})