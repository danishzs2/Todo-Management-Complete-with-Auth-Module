import mongoose from 'mongoose';
const todoSchema=new mongoose.Schema({title:{type:String,required:true,trim:true,minlength:1,maxlength:160},description:{type:String,trim:true,default:'',maxlength:2000},status:{type:String,enum:['pending','in-progress','completed'],default:'pending'},user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true}},{timestamps:true});
export default mongoose.model('Todo',todoSchema);
