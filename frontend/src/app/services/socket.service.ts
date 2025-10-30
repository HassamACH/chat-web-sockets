import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { io, Socket } from "socket.io-client";

interface ChatMessage {
  sender: string;
  text: string;
  room: string;
}

@Injectable({
  providedIn: "root",
})
export class SocketService {
  private socket: Socket;
  private readonly URL = "http://localhost:3000";

  constructor() {
    this.socket = io(this.URL);
  }

  joinRoom(room: string) {
    this.socket.emit("joinRoom", room);
  }

  sendMessage(message: ChatMessage) {
    this.socket.emit("chatMessage", message);
  }

  getMessages(): Observable<ChatMessage> {
    return new Observable((observer) => {
      this.socket.on("chatMessage", (msg) => observer.next(msg));
    });
  }
}
