import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./db/connect.js";
import chatSocket from "./sockets/chat.js";

dotenv.config();

const app = express();
app.use(cors({ origin: "*" }));
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

connectDB();

chatSocket(io);

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
