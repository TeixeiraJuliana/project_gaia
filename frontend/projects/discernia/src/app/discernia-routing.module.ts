import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AssessmentComponent } from './assessment/assessment.component';

const routes: Routes = [
  {path:'', component: AssessmentComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: []
})
export class DiscerniaRoutingModule { }
