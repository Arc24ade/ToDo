import express from 'express';
import dotenv from "dotenv";
import path from "node:path";
import cookieParser from "cookie-parser";
import cors from "cors";
import { tokenAuthentication } from './middlewares/verifyToken.js';
import authRouter from './routes/user.authrouter.js'
import userrouter from './routes/use.router.js'
import todoRouter from './routes/todos.router.js'

dotenv.config({
    path:path.resolve('backend/.env')
})

const app = express()
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser())
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));

app.use('/api/auth',authRouter)
app.use('/api/user',tokenAuthentication,userrouter)
app.use('/api/todo',tokenAuthentication,todoRouter)

export default app;