import { NgModule } from '@angular/core';
import { NoPreloading, RouterModule, Routes } from '@angular/router';

import { loadRemoteModule } from '@angular-architects/module-federation';
import { AuthGuard } from 'src/init/auth.guard';
import { MainComponent } from './main.component';

const routes: Routes = [
  { path: "", 
    component: MainComponent, canActivate: [AuthGuard],
  },
  { path: "compras" , 
    loadChildren: () => 
    loadRemoteModule({
      remoteEntry: 'http://localhost:4300/remoteEntry.js', 
      remoteName: 'homeManager',
      exposedModule: './HomeManagerModule'
    }).then((m)=> m.HomeManagerModule).catch(err => console.log('Erro no modulo', err))
  },
  { path: "avaliacoes" , 
    loadChildren: () => 
    loadRemoteModule({
      remoteEntry: 'http://localhost:4500/remoteEntry.js', 
      remoteName: 'discernia',
      exposedModule: './DiscerniaModule'
    }).then((m)=> m.DiscerniaModule).catch(err => console.log('Erro no modulo', err))
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MainRoutingModule { }
