import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';
export const protect=asyncHandler(async(req,res,next)=>{
 const header=req.headers.authorization||''; if(!header.startsWith('Bearer ')) return res.status(401).json({success:false,message:'Authentication required'});
 let payload; try{payload=jwt.verify(header.slice(7),process.env.JWT_SECRET);}catch{return res.status(401).json({success:false,message:'Invalid or expired token'});}
 const user=await User.findById(payload.sub); if(!user||!user.isActive) return res.status(401).json({success:false,message:'Account unavailable'});
 req.user=user; next();
});
export const adminOnly=(req,res,next)=>{if(req.user?.role!=='admin') return res.status(403).json({success:false,message:'Admin access required'});next();};
