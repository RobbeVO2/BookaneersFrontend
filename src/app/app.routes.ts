import {RouterModule, Routes} from '@angular/router';
import {NgModule} from '@angular/core';
import {HomeComponent} from "./home/home.component";
import {GameComponent} from "./game/game.component";
import {ExerciseComponent} from "./exercise/exercise.component";
import {LoginComponent} from './login/login.component';
import {RegisterComponent} from './register/register.component';
import {SettingsComponent} from './settings/settings.component';
import {AddTextComponent} from './text/add-text/add-text.component';
import {EditTextComponent} from './text/edit-text/edit-text.component';
import {AdminPanelComponent} from './admin-panel/admin-panel.component';
import {GameStatsComponent} from './admin-panel/game-stats/game-stats.component';

export const routes: Routes = [
  {path: "", component: HomeComponent},
  {path: "game/:id", component: GameComponent},
  {path: "game/:gameId/exercise/:id", component: ExerciseComponent},
  {path: "login", component: LoginComponent},
  {path: "register", component: RegisterComponent},
  {path: "settings", component: SettingsComponent},
  {path: "text/add", component: AddTextComponent},
  {path: "text/:id", component: EditTextComponent},
  {path: "admin", component: AdminPanelComponent},
  {path: "admin/game/:id", component: GameStatsComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {useHash: false})],
  exports: [RouterModule]
})
export class RoutingModule {
}
