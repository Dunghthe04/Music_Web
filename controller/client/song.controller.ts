import { Request, Response } from "express";
import Topic from "../../model/topic.model"
import Song from "../../model/song.model"
import Singer from "../../model/singer.model"

//index
export const list=async(req: Request, res: Response)=>{
    //lấy ra chủ đề mà ngta chọn
    const slug=req.params.slugTopic
    console.log(slug);
    
    const topic= await Topic.findOne({
        deleted: false,
        slug: slug,
        status:"active"
    })

    //từ topic lấy ra thông tin bài hát
    const songList=await Song.find({
        deleted: false,
        topicId: topic.id,
        status:"active"
    }).select("avatar title slug singerId like").lean();
    

    //lấy ra cả thông tin ca sĩ
    for(const song of songList){
      const inforSinger= await Singer.findOne({
        _id: song.singerId,
        status:"active",
        deleted: false
      }).lean();
      console.log("inforSinger",inforSinger);
      
      song["infoSinger"]=inforSinger
    } 
    console.log("list",songList);
    
    
    res.render("client/pages/songs/list",{
        pageTitle:"Danh sách bài hát",
        dataList: topic,
        songList:songList
    });
}