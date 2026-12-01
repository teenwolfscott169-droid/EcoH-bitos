import { Component, input, output } from '@angular/core';
import { Habito } from '../../models/habito.model';

// COMPONENTE PRÓPRIO DA DUPLA: mostra um único hábito em forma de cartão.
// Ele não mexe na lista nem no service. Só recebe um hábito, mostra na tela
// e avisa o componente pai (Início) quando o usuário clica em um botão.
@Component({
  selector: 'app-card-habito',
  standalone: true,
  templateUrl: './card-habito.component.html',
  styleUrl: './card-habito.component.css',
})
export class CardHabitoComponent {
  // input(): é por aqui que o pai ENVIA o hábito para o cartão.
  // O required significa que o pai é obrigado a passar esse dado.
  habito = input.required<Habito>();

  // output(): é por aqui que o cartão AVISA o pai que algo aconteceu.
  // Cada aviso leva junto o id do hábito, para o pai saber qual foi.
  aoConcluir = output<number>();
  aoRemover = output<number>();

  // Chamado pelo clique no botão Concluir/Desfazer. Emite o aviso com o id.
  concluir(): void {
    this.aoConcluir.emit(this.habito().id); // habito() com parênteses porque input é um signal
  }

  // Chamado pelo clique no botão Remover. Emite o aviso com o id.
  remover(): void {
    this.aoRemover.emit(this.habito().id);
  }
}
