import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DiscerniaComponent } from './discernia.component';

const routes: Routes = [
  {path:'avaliacoes', component: DiscerniaComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [

    
  ]
})
export class DiscerniaRoutingModule { }
