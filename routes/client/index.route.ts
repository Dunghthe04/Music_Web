import {Express} from "express"
import {topicsRoute} from "./topic.route"
import {songRouter} from "./song.route"
const clientRoutes=(app: Express): void=>{
    app.use('/topics',topicsRoute)
    app.use('/songs',songRouter)
}
export default clientRoutes