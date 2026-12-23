/**
 * Dados da seção "Diferenciais" (biblioteca B2, fase: autoridade).
 *
 * Texto e foto em curva, com os 5 diferenciais em uma faixa abaixo. São 5 exatos: a faixa tem 5 colunas.
 */
import type { IconName } from '@data/icons'
import type { Photo } from '@data/types'

import cenario from '@assets/diferenciais/cenario.jpg'
import pessoa from '@assets/diferenciais/pessoa.png'

export interface Reason {
  icon: IconName
  title: string
  description: string
}

export const why = {
  eyebrow: 'Por que a PROFILTRO',
  titleLines: ['Seu nitrogênio,', 'gerado na sua planta.'],
  text: 'Quem compra cilindro ou líquido depende do fornecimento externo e sente as variações de demanda. Com a geração PSA, o nitrogênio sai do ar comprimido da própria planta.',
  scene: { src: cenario, alt: 'Bancada de aço em área industrial com tubulação' },
  /** No lugar da pessoa recortada (sem foto de equipe no material): produtos, com sombra e reflexo próprios. */
  person: {
    src: pessoa,
    alt: 'Geradores de nitrogênio Parker NITROSource Compact e NITROSource',
  },
  reasons: [
    {
      icon: 'clock',
      title: 'Experiência acumulada',
      description: '41 anos de experiência na seleção de soluções.',
    },
    {
      icon: 'sliders',
      title: 'Seleção técnica',
      description: 'Dimensionamento por pureza, vazão e pressão.',
    },
    {
      icon: 'factory',
      title: 'Geração no local',
      description: 'Menos dependência de entregas de cilindro ou líquido.',
    },
    {
      icon: 'layers',
      title: 'Sistema modular',
      description: 'Cresce sem perder o investimento inicial.',
    },
    {
      icon: 'gauge',
      title: 'Gás monitorado',
      description: 'Controle de qualidade do gás e monitoramento remoto.',
    },
  ],
} as const satisfies {
  eyebrow: string
  titleLines: readonly string[]
  text: string
  scene: Photo
  person: Photo
  reasons: readonly [Reason, Reason, Reason, Reason, Reason]
}
