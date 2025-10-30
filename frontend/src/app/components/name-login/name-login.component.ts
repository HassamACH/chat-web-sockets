import { Component } from "@angular/core";
import { Router } from "@angular/router";

@Component({
  selector: "app-name-login",
  templateUrl: "./name-login.component.html",
  styleUrls: ["./name-login.component.css"],
})
export class NameLoginComponent {
  username: string = "";

  constructor(private router: Router) {}

  enterChat() {
    if (this.username.trim()) {
      localStorage.setItem("chat_username", this.username);
      this.router.navigate(["/chat"]);
    }
  }
}
