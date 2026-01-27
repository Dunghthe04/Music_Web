import {Express} from "express"
import {topicsRoute} from "./topic.route"
const clientRoutes=(app: Express): void=>{
    app.use('/topics',topicsRoute)
}
export default clientRoutes