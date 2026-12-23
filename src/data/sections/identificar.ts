/**
 * Dados da seção "Painel de apoio" (biblioteca B2, fase: apoio).
 *
 * Painel navy com 6 dados que o visitante pode enviar sem ter a especificação em
 * mãos. São 6 exatos: é o que deixa o painel da altura da tabela ao lado, e a lista
 * fecha em 2 colunas no tablet.
 */
import type { IconName } from '@data/icons'

export interface SupportItem {
  icon: IconName
  label: string
  hint: string
}

export const supportPanel = {
  eyebrow: 'Suporte à especificação',
  title: 'Quais dados enviar para a cotação?',
  text: 'Envie o consumo de nitrogênio e o que o processo exige. A seleção técnica parte desses dados.',
  microcopy: 'Atendimento B2B para especificação e reposição.',
  items: [
    { icon: 'cylinder', label: 'Consumo médio', hint: 'de nitrogênio, em m³/h' },
    { icon: 'trend-up', label: 'Consumo de pico', hint: 'nos horários de maior uso' },
    { icon: 'target', label: 'Pureza', hint: 'exigida pelo processo' },
    { icon: 'gauge', label: 'Pressão', hint: 'de uso do nitrogênio' },
    { icon: 'tag', label: 'Custo atual', hint: 'do cilindro ou do líquido' },
    { icon: 'vapor', label: 'Ar comprimido', hint: 'pressão e qualidade disponíveis' },
  ],
} as const satisfies {
  eyebrow: string
  title: string
  text: string
  microcopy: string
  items: readonly [SupportItem, SupportItem, SupportItem, SupportItem, SupportItem, SupportItem]
}
