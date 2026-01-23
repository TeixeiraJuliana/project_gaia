import { NgModule } from '@angular/core';
import { NoPreloading, RouterModule, Routes } from '@angular/router';
import { MainComponent } from './main/main.component';
import { loadRemoteModule } from '@angular-architects/module-federation';
import { AuthGuard } from 'src/init/auth.guard';

const routes: Routes = [
  { path: "", component: MainComponent, canActivate: [AuthGuard] },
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
  imports: [RouterModule.forRoot(routes, {enableTracing: false, preloadingStrategy: NoPreloading})],
  exports: [RouterModule]
})
export class AppRoutingModule { }
