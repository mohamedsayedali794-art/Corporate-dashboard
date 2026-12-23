import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling, withViewTransitions } from '@angular/router';
import { NgxSpinnerModule } from "ngx-spinner";
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { headerInterceptor } from './core/interceptors/header-interceptor';
import { loodingInterceptor } from './core/interceptors/looding-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes,withViewTransitions(),withInMemoryScrolling({scrollPositionRestoration: 'top'})),
    provideHttpClient(withInterceptors([headerInterceptor,loodingInterceptor])),
    importProvidersFrom(NgxSpinnerModule)
  ]
};
