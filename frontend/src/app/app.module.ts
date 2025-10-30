import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";

import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { ChatComponent } from "./pages/chat/chat.component";
import { FormsModule } from "@angular/forms";
import { NameLoginComponent } from './components/name-login/name-login.component';

@NgModule({
  declarations: [AppComponent, ChatComponent, NameLoginComponent],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
