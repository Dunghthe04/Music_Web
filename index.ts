import express,{Express,Request, Response} from "express";
import * as database from "./config/database"
import dotenv from "dotenv"
const app: Express=express();
const port: number| string=process.env.PORT||4000;


//env
dotenv.config()
//database
database.connect();
//Pug
app.set("view","./view");// phan view
app.set("view engine","bug");// cong cu engin la ug
//End pug

app.get("/topics",(req:Request, res: Response)=>{
    res.send("Chu de bai hat")
})

app.listen(port, ()=>{
    console.log(`App listening on port ${port}`);
    
})