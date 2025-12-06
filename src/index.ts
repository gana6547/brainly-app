import express, { type Request, type Response } from "express";
import z from "zod";
import { signupSchema } from "./validations/auth.schema.js";
import { ContentModel, TagsModel, UserModel } from "./db/db.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { userMiddleware } from "./middleware/middleware.js";
import mongoose from "mongoose";
dotenv.config();
const app=express();

console.log("log",process.env.MONGODB_URL);


//body-parser
app.use(express.json());

//signup
app.post("/api/v1/signup",async(req:Request,res:Response)=>{
    const parseResult=signupSchema.safeParse(req.body);

    if(!parseResult.success){
        return res.json({
            msg:"error in inputs",
            error:parseResult.error
        })
    }

    const{username,password}=parseResult.data;

    const user=await UserModel.create({
        username,
        password
    })

    res.json({
        user
    })
})

app.post("/api/v1/signin",async(req:Request,res:Response)=>{
    const {username,password}=req.body;
    
    const user=await UserModel.findOne({username});
    console.log(user);

    if(user?.password !== password){
        console.log(user);
       return res.status(404).json({
            msg:"user not matched"
        })
    }

    if(!user){
        return res.status(400).json({
            msg:"User does Not Exist"
        })
    }
    console.log("secret",process.env.JWT_SECRET!);
    
    const token=jwt.sign({id:user._id.toString()},process.env.JWT_SECRET!);
    res.status(200).json({
        token
    })
})



app.post("/api/v1/content",userMiddleware,async(req:Request,res:Response)=>{
    const{title,type,link,tags}=req.body;
    const userId=req.userId;
    const newTags=await TagsModel.create({
        title:tags
    })
    const newContent=await ContentModel.create({
        title,
        type,
        link,
        tags:[],
        userId:userId
    })
    
    res.json({
        newContent,newTags
    })
})

//edit content
app.put("/api/v1/content",userMiddleware,async(req:Request,res:Response)=>{
    const userId=req.userId;
    const {contentId,title,type,link,tags}=req.body;
    const content=await ContentModel.findById({
        _id:contentId
    })
    if(!content || content == null){
       return res.status(404).json({
            msg:"Content not found"
        })
    }

    if(content.userId.toString() !== userId){
         return res.json({
            msg:"You are not owner of this Content you can't make any changes"
        })
    }
    else{
    const editedContent=await ContentModel.findOneAndUpdate({
        _id:contentId
    },{
        title,
        type,
        link,
        tags:[],
        userId:req.userId
    },{
        new:true,runvalidatores:true
    })
    res.json({
        editedContent
    })
}
})
//delete content
app.delete("/api/v1/content",userMiddleware,async(req:Request,res:Response)=>{
    const userId=req.userId;
    const contentId=req.body.contentId;
    //find content
    const content=await ContentModel.findById({
        _id:contentId
    })
    if(!content){
       return res.status(404).json("content not found");
    }
    //isthisisthe owner of content
    if(content.userId.toString() !== userId){
         return res.status(404).json("you are not owner of this content");
    }

    const deletedContent=await ContentModel.deleteOne({
        _id:contentId
    })
    res.json({
        deletedContent
    })


    // or i can do this like 
    //await contentModel.deleteone({
    //  _id:contentId,
    //  userId:req.userId // if this is matched then only you can delete the content
    //}) 
})

//share brain 
app.get("/api/v1/sharebrain",userMiddleware,(req:Request,res:Response)=>{
    const userId=req.userId;
    console.log(userId);
    res.json({
        shareBrainURL:`http://localhost:3000/api/v1/brain/${userId.toString()}`
    })
})



//shareBrainContent
app.get("/api/v1/brain/:brainId",async(req:Request,res:Response)=>{
    const brainId=req.params.brainId;
    const content=await ContentModel.find({
        userId:new mongoose.Types.ObjectId(brainId)
    })
    res.json({
        content
    })
})

//allcontent
app.get("/api/v1/content",userMiddleware,async(req:Request,res:Response)=>{
    const userId=req.userId;
    const content=await ContentModel.find({
        userId:userId
    }).populate("userId","username")
    res.json({
        content
    })
})

app.listen(3000,()=>{
    console.log("app listing on port 3000");  
})