<<<<<<< HEAD
import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

// --- TAREAS DE JARED ---
import { FormsModule } from '@angular/forms'; // <-- 1. Importa FormsModule
import { provideHttpClient } from '@angular/common/http'; // <-- 2. Importa provideHttpClient

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),

    // --- AÑADE ESTAS DOS LÍNEAS ---
    provideHttpClient(),             // <-- 3. Añade esto para llamadas API
    importProvidersFrom(FormsModule) // <-- 4. Añade esto para formularios (ngModel)
  ]
};
=======
import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes)
  ]
};
>>>>>>> 5c80fd5065c07127e460441d0cb4ffb190dbbbd9
