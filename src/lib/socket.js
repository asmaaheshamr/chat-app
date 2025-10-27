import express from 'express';
import { Server } from 'socket.io';
import http from 'http';

const app = express();
const server = http.createServer(app);

const io = new Server(server,{
    cors: {
        origin: [
            "http://localhost:8080",
            "http://127.0.0.1:8080"
        ],
        credentials: true
    }
});

const userSocketMap = {} //// userid -> socketId

export function getReceiverSocketId(userid){
   return userSocketMap[userid];
}

io.on("connection", (socket) => {
    console.log("user connected", socket.id)

    const userId = socket.handshake.query.userId;
    if(userId){
        userSocketMap[userId] = socket.id;
    }
    //get online user
    io.emit("getOnlineUsers", Object.keys(userSocketMap));

    socket.on("disconnect", () =>{
        console.log("user disconnected", socket.id);
        delete userSocketMap[userId];
        io.emit("getOnlineUsers", Object.keys(userSocketMap));
    });
});

  export { io, app , server}

