import express from 'express';
import dotenv from 'dotenv';
import authRouter from './routes/auth.route.js'
import { connectDb } from './lib/db.js';
import messageRouter from './routes/message.router.js'
import { app, server } from "./lib/socket.js"
import cookieParser from 'cookie-parser';
import cors from 'cors';

dotenv.config();

app.use(express.json({limit: '5mb'}));
app.use(cookieParser());

app.use(cors({
    origin: [
        'http://localhost:8080',
        'http://localhost:3000',
        "http://127.0.0.1:8080"
    ], methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}))

app.use('/api/message', messageRouter);
app.use('/api/auth', authRouter);

const port = process.env.PORT;

server.listen(port, () => {
    console.log(`app is runing on port ${port}`)
    connectDb();
})

