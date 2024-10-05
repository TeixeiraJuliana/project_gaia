import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { DiscerniaModule } from './app/app.discernia.module';

platformBrowserDynamic().bootstrapModule(DiscerniaModule, {
  ngZoneEventCoalescing: true
})
  .catch(err => console.error(err));
