/**
 * Dados da seção "Aplicações" (biblioteca B2, fase: prova).
 *
 * 4 cards com foto larga (20:11) e cabeçalho centrado. O card inteiro é o CTA.
 */
import type { Photo } from '@data/types'

import app1 from '@assets/aplicacoes/aplicacao-1.png'
import app2 from '@assets/aplicacoes/aplicacao-2.png'
import app3 from '@assets/aplicacoes/aplicacao-3.png'
import app4 from '@assets/aplicacoes/aplicacao-4.png'

export interface Application {
  id: string
  label: string
  description: string
  photo: Photo
}

export const applications = {
  eyebrow: 'Seleção para seu processo',
  title: 'Onde usar o nitrogênio gerado no local',
  /** Trecho do título em azul. */
  titleHighlight: 'gerado no local',
  text: 'A pureza e a vazão mudam conforme o processo, da embalagem de alimentos ao corte a laser.',
  items: [
    {
      id: 'alimentos',
      label: 'Embalagem de alimentos',
      description: 'Nitrogênio na produção e na embalagem de laticínios, café e snacks.',
      photo: { src: app1, alt: 'Linha de processamento de alimentos, com maçãs em seleção' },
    },
    {
      id: 'bebidas',
      label: 'Envase de bebidas',
      description: 'Gás gerado no local para as linhas de envase.',
      photo: { src: app2, alt: 'Linha de envase com garrafas presas por garras' },
    },
    {
      id: 'farmaceutica',
      label: 'Farmacêutica',
      description: 'Nitrogênio na fabricação primária e secundária.',
      photo: { src: app3, alt: 'Profissional com touca, máscara e óculos em laboratório' },
    },
    {
      id: 'materiais',
      label: 'Corte a laser e tratamento\u00a0térmico',
      description: 'Gás de processo no processamento de materiais.',
      photo: { src: app4, alt: 'Geradores de nitrogênio Parker NITROSource Compact e NITROSource' },
    },
  ],
} as const satisfies {
  eyebrow: string
  title: string
  titleHighlight: string
  text: string
  items: readonly [Application, Application, Application, Application]
}
