/**
 * Dados da seção "Tabela técnica" (biblioteca B2, fase: oferta).
 *
 * Para quando a oferta se distingue por número, não por foto: medidas, faixas de
 * pressão, potências, bitolas. 3 a 5 colunas e 4 a 10 linhas — acima disso a
 * tabela deixa de ser argumento de venda e passa a ser catálogo, que é PDF.
 *
 * `cells` de cada linha precisa ter exactamente o mesmo tamanho de `columns`.
 */
import type { IconName } from '@data/icons'

export interface SpecRow {
  id: string
  cells: readonly string[]
  /**
   * Linha destacada (a mais vendida, a mais pedida). No máximo uma por tabela.
   * Informe sempre (true/false): com `as const`, campo ausente sai do tipo.
   */
  highlight: boolean
}

export const specs = {
  eyebrow: 'Consulte modelos Parker',
  title: 'Modelos NITROSource por vazão e pureza',
  /** Trecho do título em azul. */
  titleHighlight: 'por vazão e pureza',
  text: 'Ar de entrada de 5 a 13\u00a0bar\u00a0g, com qualidade ISO\u00a08573-1 classe 2.2.2. Ambiente de 5 a 50\u00a0°C. Ruído abaixo de 80\u00a0dB(A).',
  /** Título comum às colunas de número. */
  columnsLabel: 'Vazão de nitrogênio (m³/h) por oxigênio residual',
  columns: ['Modelo', '10 ppm', '0,1%', '1%', '5%'],
  rows: [
    { id: 'n2-20p', cells: ['N2-20P', '4,5', '12,4', '21,3', '33,7'], highlight: false },
    { id: 'n2-25p', cells: ['N2-25P', '6,8', '18,6', '32,0', '50,6'], highlight: false },
    { id: 'n2-35p', cells: ['N2-35P', '9,0', '24,8', '42,6', '67,4'], highlight: false },
    { id: 'n2-45p', cells: ['N2-45P', '11,3', '31,0', '53,3', '84,3'], highlight: false },
    { id: 'n2-55p', cells: ['N2-55P', '13,5', '37,2', '63,9', '101,1'], highlight: false },
    { id: 'n2-60p', cells: ['N2-60P', '15,0', '41,2', '70,8', '112,1'], highlight: false },
    { id: 'n2-65p', cells: ['N2-65P', '17,1', '47,1', '80,9', '128,1'], highlight: false },
    { id: 'n2-75p', cells: ['N2-75P', '18,6', '51,3', '88,2', '139,5'], highlight: false },
    { id: 'n2-80p', cells: ['N2-80P', '20,7', '57,0', '98,0', '155,0'], highlight: false },
  ],
  /** Rodapé da tabela: onde vai o que não cabe em célula. */
  note: 'Ar de entrada a 7\u00a0bar\u00a0g e ambiente de 20 a 25\u00a0°C. m³ a 20\u00a0°C e 1013\u00a0mbar. Outras purezas e condições sob consulta.',
  /** Ícone do rodapé. */
  noteIcon: 'info' satisfies IconName,
} as const satisfies {
  eyebrow: string
  title: string
  titleHighlight: string
  text: string
  columnsLabel: string
  columns: readonly string[]
  rows: readonly SpecRow[]
  note: string
  noteIcon: IconName
}
