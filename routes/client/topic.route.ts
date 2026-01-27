import { Request, Response, Router } from "express";
import Topic from "../../model/topic.model"
const router:Router= Router();

router.get('/', async(req: Request, res: Response)=>{
    const topic= await Topic.find({
        deleted: false
    })
    console.log(topic);
    res.render("client/pages/topics/index");
})
export const topicsRoute: Router=router