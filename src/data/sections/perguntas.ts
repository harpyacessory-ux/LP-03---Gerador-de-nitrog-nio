/**
 * Dados da seção "Perguntas frequentes" (biblioteca B2, fase: autoridade).
 *
 * 4 a 8 perguntas. Servem para derrubar a última objeção antes do formulário, não
 * para explicar o produto — isso é trabalho das seções de oferta. Se a resposta
 * passar de 3 linhas, a objeção é grande demais para um acordeão e merece seção.
 *
 * As perguntas são as que o comercial realmente ouve, na palavra do cliente.
 */
export interface Question {
  id: string
  question: string
  answer: string
}

export const faq = {
  eyebrow: 'Perguntas frequentes',
  title: 'Dúvidas antes de pedir a cotação',
  /** Trecho do título em azul. */
  titleHighlight: 'pedir a cotação',
  text: 'O que considerar para avaliar um gerador de nitrogênio industrial.',
  items: [
    {
      id: 'retorno',
      question: 'Qual o retorno?',
      answer:
        'Depende do consumo, da energia, da manutenção e do investimento. Envie o consumo médio e de pico e o custo atual para a avaliação.',
    },
    {
      id: 'prazo',
      question: 'Qual o prazo de entrega?',
      answer: 'Consulte disponibilidade e configuração com a equipe.',
    },
    {
      id: 'pureza',
      question: 'Que pureza o NITROSource entrega?',
      answer:
        'De 95% a 99,9995%, ou seja, de 5% a 5\u00a0ppm de oxigênio residual. Quanto maior a pureza, menor a vazão de cada modelo.',
    },
    {
      id: 'entrada',
      question: 'O que o gerador precisa na entrada?',
      answer:
        'Ar comprimido de 5 a 13\u00a0bar\u00a0g, com qualidade ISO\u00a08573-1 classe 2.2.2. A PROFILTRO também atende filtração e secagem.',
    },
  ],
} as const satisfies {
  eyebrow: string
  title: string
  titleHighlight: string
  text: string
  items: readonly Question[]
}
