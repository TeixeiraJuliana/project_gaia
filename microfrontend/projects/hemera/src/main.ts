import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/hemera.module';

platformBrowserDynamic().bootstrapModule(AppModule, {
  ngZoneEventCoalescing: true
})
  .catch(err => console.error(err));
