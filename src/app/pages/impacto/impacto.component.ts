import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Habito } from '../../models/habito.model';
import { HabitosService } from '../../services/habitos.service';

// SEGUNDA TELA (rota /impacto): é o nosso DIFERENCIAL CRIATIVO.
// Mostra quanto de água, energia e dinheiro a pessoa já economizou
// e uma meta mensal com barra de progresso.
@Component({
  selector: 'app-impacto',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './impacto.component.html',
  styleUrl: './impacto.component.css',
})
export class ImpactoComponent {
  // Valor digitado no campo "Mudar meta" (ligado ao input por ngModel)
  novaMeta: number;
  // Mensagem de confirmação depois de salvar a meta
  aviso = '';

  // Recebe o mesmo service da tela Início, por isso os dados são os mesmos nas duas telas.
  constructor(public habitosService: HabitosService) {
    // Começa o campo já preenchido com a meta que está salva atualmente
    this.novaMeta = this.habitosService.metaMensal;
  }

  // Salva a meta nova quando o usuário clica em "Salvar meta".
  // O service é quem guarda no localStorage, para a meta continuar depois de recarregar.
  atualizarMeta(): void {
    if (Number(this.novaMeta) > 0) {
      this.habitosService.salvarMeta(Number(this.novaMeta));
      this.aviso = 'Meta atualizada!';
    }
  }

  // Devolve só os hábitos concluídos, para mostrar na lista no fim da tela
  habitosConcluidos(): Habito[] {
    return this.habitosService.listar().filter((item) => item.concluido);
  }
}
