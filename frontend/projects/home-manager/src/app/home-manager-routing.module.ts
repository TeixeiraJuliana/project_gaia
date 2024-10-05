import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppShoppingCartComponent } from './app-shopping-cart/app-shopping-cart.component';

const routes: Routes = [
  { path: "compras", component: AppShoppingCartComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
