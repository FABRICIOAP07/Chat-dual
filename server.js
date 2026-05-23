import { Server } from "socket.io";

const io = new Server(3001, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {
  console.log("Usuario conectado: " + socket.id);
  
  socket.on("send-message", (message) => {
    io.emit("receive-message", message);
  });
});