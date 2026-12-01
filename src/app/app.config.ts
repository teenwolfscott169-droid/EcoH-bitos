import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

// Aqui ficam as configurações gerais do app.
// O provideRouter(routes) é o que "liga" o roteamento: sem ele os links
// (routerLink) e a troca de telas não funcionariam.
// O provideZoneChangeDetection já veio com o projeto e cuida de atualizar a tela
// quando algo muda (clique, digitação etc.).
export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes)],
};
