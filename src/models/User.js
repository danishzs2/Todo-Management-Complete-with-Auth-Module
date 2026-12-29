import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
const userSchema = new mongoose.Schema({
  name:{type:String,required:true,trim:true,minlength:2,maxlength:80},
  email:{type:String,required:true,unique:true,lowercase:true,trim:true},
  password:{type:String,required:true,select:false,minlength:8},
  role:{type:String,enum:['user','admin'],default:'user'},
  isVerified:{type:Boolean,default:false},
  isActive:{type:Boolean,default:true},
  verificationCodeHash:{type:String,select:false}, verificationCodeExpires:{type:Date,select:false},
  resetCodeHash:{type:String,select:false}, resetCodeExpires:{type:Date,select:false}
},{timestamps:true});
userSchema.pre('save', async function(){ if(this.isModified('password')) this.password=await bcrypt.hash(this.password, Number(process.env.BCRYPT_SALT_ROUNDS)||12); });
userSchema.methods.comparePassword=function(candidate){return bcrypt.compare(candidate,this.password);};
userSchema.methods.toSafeJSON=function(){const o=this.toObject();delete o.password;delete o.verificationCodeHash;delete o.verificationCodeExpires;delete o.resetCodeHash;delete o.resetCodeExpires;return o;};
export default mongoose.model('User',userSchema);
