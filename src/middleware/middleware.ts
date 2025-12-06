import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import mongoose from "mongoose";

export function userMiddleware(req:Request,res:Response,next:NextFunction){
    const token=req.headers["authorization"];
    if(token){
    const user=jwt.verify(token as string,process.env.JWT_SECRET!) as JwtPayload;
    req.userId=new mongoose.Types.ObjectId(req.userId);
    next();
    }
    else{
        return res.status(400).json({
        msg:"token not found"
    })
    }
}