import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CardHabitoComponent } from '../../components/card-habito/card-habito.component';
import { Habito } from '../../models/habito.model';
import { HabitosService } from '../../services/habitos.service';

// TELA PRINCIPAL: tem o formulário para cadastrar hábitos, o resumo da economia
// e a lista de hábitos. Ela usa o FormsModule (para o ngModel) e o nosso
// CardHabitoComponent (um cartão para cada item da lista).
@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [FormsModule, CardHabitoComponent],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css',
})
export class InicioComponent {
  // Campos do formulário (ligados aos inputs pelo [(ngModel)] no HTML)
  nome = '';
  tipo = 'Água';
  quantidade = 300;
  // Filtro da lista: 'todos', 'Água', 'Energia' ou 'concluidos'
  filtro = 'todos';
  // Mensagem de erro mostrada quando o formulário está inválido
  erro = '';

  // O Angular entrega o service pronto aqui (injeção de dependência).
  // É public para o HTML conseguir usar habitosService direto.
  constructor(public habitosService: HabitosService) {}

  // Quando o usuário troca entre Água e Energia, colocamos um valor padrão
  // que faz sentido para cada tipo (300 litros ou 10 kWh).
  trocarTipo(): void {
    if (this.tipo === 'Água') {
      this.quantidade = 300;
    } else {
      this.quantidade = 10;
    }
  }

  // Chamado quando o formulário é enviado. Primeiro valida, depois manda o service adicionar.
  adicionar(): void {
    // validação 1: o nome não pode estar vazio (nem só com espaços)
    if (this.nome.trim() === '') {
      this.erro = 'Digite o nome do hábito.';
      return; // para aqui e não adiciona
    }

    // validação 2: a quantidade precisa ser maior que zero
    if (Number(this.quantidade) <= 0) {
      this.erro = 'Digite uma quantidade maior que zero.';
      return;
    }

    // tudo certo: o service adiciona e salva no localStorage
    this.habitosService.adicionar(this.nome, this.tipo, Number(this.quantidade));
    // limpa o campo de nome e a mensagem de erro para o próximo cadastro
    this.nome = '';
    this.erro = '';
  }

  // Devolve a lista já filtrada de acordo com o botão de filtro escolhido.
  // O @for do HTML usa este método, então a lista se atualiza sozinha quando o filtro muda.
  listaFiltrada(): Habito[] {
    const lista = this.habitosService.listar();

    // filtro por tipo
    if (this.filtro === 'Água' || this.filtro === 'Energia') {
      return lista.filter((item) => item.tipo === this.filtro);
    }

    // filtro só dos concluídos
    if (this.filtro === 'concluidos') {
      return lista.filter((item) => item.concluido);
    }

    // 'todos': devolve a lista completa
    return lista;
  }

  // Este método roda quando o cartão emite o output aoConcluir.
  // O cartão só avisa; quem altera os dados de verdade é o service.
  concluir(id: number): void {
    this.habitosService.marcarConcluido(id);
  }

  // Este método roda quando o cartão emite o output aoRemover
  remover(id: number): void {
    this.habitosService.remover(id);
  }
}
