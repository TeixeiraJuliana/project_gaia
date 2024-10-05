import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DiscerniaComponent } from './discernia.component';
import { AssessmentComponent } from './assessment/assessment.component';

const routes: Routes = [
  {path:'avaliacoes', component: AssessmentComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [

    
  ]
})
export class DiscerniaRoutingModule { }
