import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { NameLoginComponent } from "./components/name-login/name-login.component";
import { ChatComponent } from "./pages/chat/chat.component";

const routes: Routes = [
  { path: "", component: NameLoginComponent },
  { path: "chat", component: ChatComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
