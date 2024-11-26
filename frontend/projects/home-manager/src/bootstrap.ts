import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { HomeManagerModule } from './app/home-manager.module';


platformBrowserDynamic().bootstrapModule(HomeManagerModule)
  .catch(err => console.error(err));
