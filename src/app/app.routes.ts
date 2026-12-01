import { Routes } from '@angular/router';
import { ImpactoComponent } from './pages/impacto/impacto.component';
import { InicioComponent } from './pages/inicio/inicio.component';

// Lista de rotas: cada endereço da barra do navegador abre uma tela diferente.
export const routes: Routes = [
  // endereço vazio (página inicial) -> tela da lista de hábitos
  { path: '', component: InicioComponent },
  // /impacto -> segunda tela, com os totais de economia e a meta mensal
  { path: 'impacto', component: ImpactoComponent },
  // qualquer endereço que não existe volta para a tela inicial
  { path: '**', redirectTo: '' },
];
