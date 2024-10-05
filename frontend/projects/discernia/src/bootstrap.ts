import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { DiscerniaModule } from './app/discernia.module';


platformBrowserDynamic().bootstrapModule(DiscerniaModule)
  .catch(err => console.error(err));
