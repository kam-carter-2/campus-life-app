require('dotenv').config();
const mongoose=require('mongoose');
const app=require('./app');
const PORT=Number(process.env.PORT)||5001;
async function start(){if(!process.env.JWT_SECRET||process.env.JWT_SECRET.length<64)throw new Error('JWT_SECRET must be set to a secure secret of at least 64 characters');if(!process.env.MONGO_URI)throw new Error('MONGO_URI is required');await mongoose.connect(process.env.MONGO_URI);console.log('MongoDB connected');const server=app.listen(PORT,'0.0.0.0',()=>console.log(`Campus Life API listening on ${PORT}`));const shutdown=async()=>{server.close(async()=>{await mongoose.disconnect();process.exit(0)})};process.on('SIGTERM',shutdown);process.on('SIGINT',shutdown)}
start().catch(e=>{console.error('Failed to start API:',e.message);process.exit(1)});
