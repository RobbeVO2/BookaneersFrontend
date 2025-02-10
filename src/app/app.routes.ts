import { Routes, RouterModule } from '@angular/router';
import {NgModule} from '@angular/core';
import {HomeComponent} from "./home/home.component";
import {TextComponent} from "./text/text.component";
import {ExerciseComponent} from "./exercise/exercise.component";

export const routes: Routes = [
    {path: "", component: HomeComponent},
    {path: "text/:id", component: TextComponent},
    {path: "text/:textId/exercise/:id", component: ExerciseComponent}
];

@NgModule({
    imports: [RouterModule.forRoot(routes, {useHash: false})],
    exports: [RouterModule]
})
export class RoutingModule {}
