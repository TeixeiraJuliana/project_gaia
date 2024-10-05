import { NgModule } from '@angular/core';
import { ServerModule } from '@angular/platform-server';

import { DiscerniaModule } from './app.discernia.module';
import { DiscerniaComponent } from './app.discernia.component';


@NgModule({
  imports: [
    DiscerniaModule,
    ServerModule,
  ],
  bootstrap: [DiscerniaComponent],
})
export class DiscerniaServerModule {}
