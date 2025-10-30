import { Message } from "../models/message.js";

export default function chatSocket(io) {
  io.on("connection", (socket) => {
    console.log("Usuario conectado: ", socket.id);

    socket.on("joinRoom", (room) => {
      socket.join(room);
      console.log(`Usuario ${socket.id} se unió a la sala ${room}`);
    });

    socket.on("chatMessage", async ({ sender, text, room }) => {
      const newMsg = Message({ sender, text, room });
      await newMsg.save();

      io.to(room).emit("chatMessage", newMsg);
    });

    socket.on("disconnect", () => {
      console.log("Usuario desconectado: ", socket.id);
    });
  });
}
