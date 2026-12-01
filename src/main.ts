import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

// Este é o primeiro arquivo que roda. Ele liga o app: pega o AppComponent
// (a "casca" da página) e as configurações do appConfig e coloca tudo na tela.
// Se der algum erro na inicialização, ele aparece no console do navegador.
bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));
