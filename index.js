const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoute = require("./routes/authRoutes");

const chatRoutes = require("./routes/chatRoutes");
const messageRoutes = require("./routes/messageRoutes");
const { connection } = require("mongoose");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json()) 
app.use("/api/auth", authRoute);
app.use("/api/chat", chatRoutes);
app.use("/api/message", messageRoutes);

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log("Server is running now ");
});

// Soket.io Setup

const io = require("socket.io")(server, {
  pingTimeout: 60000,
  cors: {
    origin: "*",
  },
});

io.on(connection, (socket) => {
  console.log("⚡ New client connected:", socket.id);
  socket.on("setup", (userData) => {
    socket.join(userData._id);
    console.log("User joined:", userData._id);
    socket.emit("connected");
  });

  // join a specific chat room
  socket.on("join chat",(room)=>{
    socket.join(room);
        console.log("User joined chat room:", room);
  })

  socket.on("typing",(room)=>socket.in(room).emit("typing"));
  socket.on("stop typing",(room)=>socket.in(room).emit("stop typing"))

  //send message 
  socket.on("new message",(newMessage)=>{
    let chat=newMessage.chat;
    if(!chat.users) return;
    chat.users.forEach((user)=>{
        if(user._id==newMessage.sender._id) return;

        socket.in(user._id).emit("message received",newMessage);
    })
  })

  // dosconnect
  socket.on("disconnect",()=>{
        console.log("❌ Client disconnected:",socket.id);
  })
});

