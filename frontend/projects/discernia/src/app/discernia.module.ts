import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { DiscerniaRoutingModule  } from './discernia-routing.module';
import { DiscerniaComponent } from './discernia.component';
import { RouterModule } from '@angular/router';


@NgModule({
  declarations: [
    DiscerniaComponent
  ],
  imports: [
    BrowserModule,
    DiscerniaRoutingModule,
    RouterModule.forChild([
      {path: '' , component: DiscerniaComponent}
    ])
    
  ],
  providers: [],
  bootstrap: [DiscerniaComponent]
})
export class DiscerniaModule { }
