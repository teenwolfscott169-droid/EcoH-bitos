import { Injectable } from '@angular/core';
import { Habito } from '../models/habito.model';

// O service é o "cérebro" dos dados: guarda a lista de hábitos, faz os cálculos
// e cuida de salvar/carregar no navegador. As telas só chamam os métodos daqui.
// Com providedIn: 'root' existe uma única cópia do service no app inteiro,
// então a tela Início e a tela Meu Impacto enxergam sempre a mesma lista.
@Injectable({
  providedIn: 'root',
})
export class HabitosService {
  // Nomes (chaves) com que guardamos as coisas no localStorage.
  // O localStorage funciona como um dicionário: chave -> texto.
  chaveLista = 'ecohabitos_dados';
  chaveMeta = 'ecohabitos_meta';

  // A lista de hábitos que fica na memória enquanto o app está aberto
  habitos: Habito[] = [];
  // Meta de economia do mês, em reais (50 é o valor padrão)
  metaMensal = 50;

  // O constructor roda uma vez, quando o app abre.
  // É aqui que chamamos carregar() para recuperar o que foi salvo antes.
  constructor() {
    this.carregar();
  }

  // Devolve a lista para as telas mostrarem
  listar(): Habito[] {
    return this.habitos;
  }

  // ADICIONAR: monta um hábito novo, coloca no começo da lista e salva
  adicionar(nome: string, tipo: string, quantidade: number): void {
    const novo: Habito = {
      id: Date.now(), // a data/hora em milissegundos nunca se repete, então serve de id
      nome: nome.trim(), // trim tira espaços sobrando no começo e no fim
      tipo: tipo,
      quantidade: quantidade,
      valorReais: this.calcularValor(tipo, quantidade),
      concluido: false, // todo hábito novo começa como não concluído
    };

    // unshift coloca no início, assim o mais novo aparece primeiro na tela
    this.habitos.unshift(novo);
    this.salvar(); // sempre salva depois de mudar a lista
  }

  // CONCLUIR: procura o hábito pelo id e inverte o valor de concluido.
  // Como inverte, o mesmo botão serve para "Concluir" e "Desfazer".
  marcarConcluido(id: number): void {
    for (const item of this.habitos) {
      if (item.id === id) {
        item.concluido = !item.concluido;
      }
    }
    this.salvar();
  }

  // REMOVER: o filter cria uma lista nova só com os hábitos de id diferente,
  // ou seja, o hábito removido fica de fora.
  remover(id: number): void {
    this.habitos = this.habitos.filter((item) => item.id !== id);
    this.salvar();
  }

  // Guarda a nova meta mensal. Só aceita valores maiores que zero.
  // A meta é um número simples, então vai direto para o localStorage
  // com a sua própria chave, separada da lista.
  salvarMeta(valor: number): void {
    if (valor > 0) {
      this.metaMensal = Number(valor.toFixed(2)); // limita a 2 casas decimais
      localStorage.setItem(this.chaveMeta, String(this.metaMensal)); // o localStorage só guarda texto
    }
  }

  // DIFERENCIAL CRIATIVO (cálculo de impacto): converte a quantidade economizada em reais.
  // Usamos valores aproximados: R$ 0,012 por litro de água e R$ 0,85 por kWh de energia.
  calcularValor(tipo: string, quantidade: number): number {
    if (tipo === 'Água') {
      return Number((quantidade * 0.012).toFixed(2));
    }
    // se não é água, é energia
    return Number((quantidade * 0.85).toFixed(2));
  }

  // Soma os litros de água dos hábitos concluídos.
  // Só conta o que já foi concluído, porque só aí a economia é real.
  totalLitros(): number {
    let soma = 0;
    for (const item of this.habitos) {
      if (item.concluido && item.tipo === 'Água') {
        soma += item.quantidade;
      }
    }
    return Number(soma.toFixed(1));
  }

  // Mesma ideia do totalLitros, mas para os kWh de energia
  totalKwh(): number {
    let soma = 0;
    for (const item of this.habitos) {
      if (item.concluido && item.tipo === 'Energia') {
        soma += item.quantidade;
      }
    }
    return Number(soma.toFixed(1));
  }

  // Soma o dinheiro economizado em todos os hábitos concluídos (água + energia)
  totalReais(): number {
    let soma = 0;
    for (const item of this.habitos) {
      if (item.concluido) {
        soma += item.valorReais;
      }
    }
    return Number(soma.toFixed(2));
  }

  // Conta quantos hábitos já foram concluídos (aparece em "Meus hábitos (2/4)")
  totalConcluidos(): number {
    let qtd = 0;
    for (const item of this.habitos) {
      if (item.concluido) {
        qtd++;
      }
    }
    return qtd;
  }

  // Conta os hábitos concluídos de um tipo específico ('Água' ou 'Energia')
  contarPorTipo(tipo: string): number {
    let qtd = 0;
    for (const item of this.habitos) {
      if (item.concluido && item.tipo === tipo) {
        qtd++;
      }
    }
    return qtd;
  }

  // DIFERENCIAL CRIATIVO (meta mensal): calcula quantos % da meta já foi atingido.
  // Serve para preencher a barra de progresso na tela Meu Impacto.
  porcentagemMeta(): number {
    // evita divisão por zero caso a meta seja 0
    if (this.metaMensal <= 0) {
      return 0;
    }
    const pct = Math.round((this.totalReais() / this.metaMensal) * 100);
    // trava em 100 para a barra não passar do tamanho da caixa
    if (pct > 100) {
      return 100;
    }
    return pct;
  }

  // ============================================================
  // PERSISTÊNCIA - COMO OS DADOS SÃO SALVOS
  // ============================================================
  // 1) O localStorage só consegue guardar texto, e a nossa lista é um array de objetos.
  // 2) Por isso usamos JSON.stringify, que transforma a lista inteira em um texto no formato JSON.
  // 3) Com localStorage.setItem guardamos esse texto no navegador, usando a chave 'ecohabitos_dados'.
  // 4) Chamamos este método depois de toda mudança (adicionar, concluir, remover),
  //    então o que está salvo nunca fica desatualizado.
  // 5) O localStorage não some quando a página é recarregada nem quando o navegador é fechado.
  salvar(): void {
    localStorage.setItem(this.chaveLista, JSON.stringify(this.habitos));
  }

  // ============================================================
  // PERSISTÊNCIA - COMO OS DADOS SÃO CARREGADOS
  // ============================================================
  // Este método é chamado pelo constructor, ou seja, toda vez que o app abre.
  // Passo 1: lemos a meta salva (se existir e for maior que zero) e usamos no lugar do 50 padrão.
  // Passo 2: lemos a lista com localStorage.getItem. Se nunca foi salvo nada, ele devolve null.
  // Passo 3: se existe texto salvo, JSON.parse faz o caminho inverso do stringify
  //          e transforma o texto de volta em uma lista de hábitos.
  // Passo 4: se é a primeira vez que o app abre (null), criamos 4 hábitos de exemplo
  //          para a tela não começar vazia e já salvamos eles com salvar().
  carregar(): void {
    // Passo 1: meta mensal
    const metaSalva = localStorage.getItem(this.chaveMeta);
    if (metaSalva !== null && Number(metaSalva) > 0) {
      this.metaMensal = Number(metaSalva); // volta de texto para número
    }

    // Passo 2: lista de hábitos
    const dados = localStorage.getItem(this.chaveLista);
    if (dados !== null) {
      // Passo 3: já tinha dados salvos, então converte o texto de volta em lista
      this.habitos = JSON.parse(dados);
    } else {
      // Passo 4: primeira vez usando o app, então começa com hábitos de exemplo
      this.habitos = [
        {
          id: 1,
          nome: 'Reduzir o banho em 5 minutos',
          tipo: 'Água',
          quantidade: 900,
          valorReais: 10.8,
          concluido: true,
        },
        {
          id: 2,
          nome: 'Trocar lâmpadas comuns por LED',
          tipo: 'Energia',
          quantidade: 18,
          valorReais: 15.3,
          concluido: true,
        },
        {
          id: 3,
          nome: 'Fechar a torneira ao escovar os dentes',
          tipo: 'Água',
          quantidade: 450,
          valorReais: 5.4,
          concluido: false,
        },
        {
          id: 4,
          nome: 'Tirar aparelhos da tomada à noite',
          tipo: 'Energia',
          quantidade: 12,
          valorReais: 10.2,
          concluido: false,
        },
      ];
      this.salvar(); // guarda os exemplos para a próxima vez que abrir
    }
  }
}
