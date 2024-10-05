import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-discernia-routing.module';
import { DiscerniaComponent } from './app.discernia.component';

@NgModule({
  declarations: [
    DiscerniaComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [DiscerniaComponent]
})
export class DiscerniaModule { }
