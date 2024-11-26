import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { HomeManagerComponent } from './home-manager.component';
import { RouterModule } from '@angular/router';
import { AppShoppingCartComponent } from './app-shopping-cart/app-shopping-cart.component';
import { HomeManagerRoutingModule } from './home-manager-routing.module';

@NgModule({
  declarations: [
    
  ],
  imports: [
    BrowserModule,
    HomeManagerRoutingModule
  ],
  providers: [],
  bootstrap: [HomeManagerComponent]
})
export class HomeManagerModule { }
