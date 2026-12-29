import 'dotenv/config';import app from './app.js';import {connectDB} from './config/db.js';
const port=Number(process.env.PORT)||4000;
if(!process.env.JWT_SECRET||process.env.JWT_SECRET.length<32)throw new Error('JWT_SECRET must be at least 32 characters long.');
try{await connectDB();app.listen(port,()=>console.log(`Server running on port ${port}`));}catch(err){console.error('Startup failed:',err.message);process.exit(1);}
