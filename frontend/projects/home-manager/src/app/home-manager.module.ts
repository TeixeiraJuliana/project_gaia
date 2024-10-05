import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { HomeManagerComponent } from './home-manager.component';
import { RouterModule } from '@angular/router';
import { AppShoppingCartComponent } from './app-shopping-cart/app-shopping-cart.component';

@NgModule({
  declarations: [
    
  ],
  imports: [
    BrowserModule, 
    RouterModule.forChild([
      {path: '' , component: AppShoppingCartComponent}
    ])
  ],
  providers: [],
  bootstrap: [HomeManagerComponent]
})
export class HomeManagerModule { }
