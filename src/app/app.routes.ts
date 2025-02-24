import {Routes, RouterModule} from '@angular/router';
import {NgModule} from '@angular/core';
import {HomeComponent} from "./home/home.component";
import {GameComponent} from "./game/game.component";
import {ExerciseComponent} from "./exercise/exercise.component";
import {LoginComponent} from './login/login.component';
import {RegisterComponent} from './register/register.component';

export const routes: Routes = [
  {path: "", component: HomeComponent},
  {path: "game/:id", component: GameComponent},
  {path: "game/:gameId/exercise/:id", component: ExerciseComponent},
  {path: "login", component: LoginComponent},
  {path: "register", component: RegisterComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {useHash: false})],
  exports: [RouterModule]
})
export class RoutingModule {
}
