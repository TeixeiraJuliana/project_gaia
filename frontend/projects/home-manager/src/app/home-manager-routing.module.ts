import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppShoppingCartComponent } from './app-shopping-cart/app-shopping-cart.component';

const routes: Routes = [
  { path: "", component: AppShoppingCartComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeManagerRoutingModule { }


