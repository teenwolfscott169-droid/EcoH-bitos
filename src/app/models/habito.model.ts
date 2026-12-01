// Modelo de dados: define como é um "hábito" no nosso app.
// Usar interface ajuda o TypeScript a avisar se esquecermos algum campo.
export interface Habito {
  id: number;          // número único, usado para achar o hábito ao concluir ou remover
  nome: string;        // o que a pessoa vai fazer (ex: "Reduzir o banho em 5 minutos")
  tipo: string;        // 'Água' ou 'Energia'
  quantidade: number;  // litros por mês (água) ou kWh por mês (energia) que o hábito economiza
  valorReais: number;  // economia estimada em reais, calculada a partir da quantidade
  concluido: boolean;  // true quando a pessoa já adotou o hábito
}
