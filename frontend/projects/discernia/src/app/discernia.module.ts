import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { DiscerniaRoutingModule  } from './discernia-routing.module';
import { DiscerniaComponent } from './discernia.component';
import { RouterModule } from '@angular/router';
import { AssessmentComponent } from './assessment/assessment.component';


@NgModule({
  declarations: [
  ],
  imports: [
    BrowserModule,
    DiscerniaRoutingModule,
    RouterModule.forChild([
      {path: '' , component: AssessmentComponent}
    ])
    
  ],
  providers: [],
  bootstrap: [DiscerniaComponent]
})
export class DiscerniaModule { }
