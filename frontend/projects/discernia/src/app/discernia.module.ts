import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { DiscerniaRoutingModule  } from './discernia-routing.module';
import { DiscerniaComponent } from './discernia.component';


@NgModule({
  declarations: [
    DiscerniaComponent
  ],
  imports: [
    BrowserModule,
    DiscerniaRoutingModule 
  ],
  providers: [],
  bootstrap: [DiscerniaComponent]
})
export class DiscerniaModule { }
