import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

// Componente raiz: é a estrutura fixa do site (topo, menu e rodapé).
// Importamos RouterOutlet (onde as telas aparecem), RouterLink (os links do menu)
// e RouterLinkActive (para destacar o link da tela em que o usuário está).
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {}
