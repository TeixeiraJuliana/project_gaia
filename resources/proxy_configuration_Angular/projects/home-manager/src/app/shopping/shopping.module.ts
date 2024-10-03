import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppShoppingCartComponent } from '../app-shopping-cart/app-shopping-cart.component';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';



@NgModule({
  declarations: [
    AppShoppingCartComponent
  ],
  imports: [
    CommonModule,
    BrowserModule,
    RouterModule.forChild([
      {path: '' , component: AppShoppingCartComponent}
    ])
  ]
})
export class ShoppingModule { }
