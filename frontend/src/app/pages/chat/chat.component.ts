import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { SocketService } from "src/app/services/socket.service";

@Component({
  selector: "app-chat",
  templateUrl: "./chat.component.html",
})
export class ChatComponent implements OnInit {
  messages: any[] = [];
  newMessage = "";
  username = "";
  room = "general";

  constructor(
    private socketService: SocketService,
    private router: Router,
  ) {}

  ngOnInit() {
    const storedUsername = localStorage.getItem("chat_username");
    if (!storedUsername) {
      this.router.navigate(["/"]);
      return;
    }

    this.username = storedUsername;
    this.socketService.joinRoom(this.room);

    this.socketService.getMessages().subscribe((msg) => {
      this.messages.push(msg);
    });
  }

  sendMessage() {
    if (this.newMessage.trim()) {
      this.socketService.sendMessage({
        sender: this.username,
        text: this.newMessage,
        room: this.room,
      });
      this.newMessage = "";
    }
  }

  logout() {
    localStorage.removeItem("chat_username");
    this.router.navigate(["/"]);
  }
}
