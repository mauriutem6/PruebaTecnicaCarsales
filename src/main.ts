import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { provideHttpClient } from '@angular/common/http'; // <-- ¡IMPORTANTE!

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient() // <-- Registrar el proveedor HTTP
  ]
}).catch(err => console.error(err))