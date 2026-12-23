/**
 * Dados da seção "Vitrine de produtos" (biblioteca B2, fase: oferta).
 *
 * Fotos recortadas rente ao produto, com fundo transparente: o cartão ajusta cada uma pela base.
 * O primeiro grupo vira o cabeçalho da grade; os seguintes, um cartão azul antes dos seus produtos.
 * Aqui o segundo não tem produtos: o cartão azul é o caminho de quem não sabe qual versão pedir.
 */
import type { Photo } from '@data/types'

import produto1 from '@assets/vitrine/produto-1.png'
import produto2 from '@assets/vitrine/produto-2.png'

/** Linha de produtos, que corresponde a um grupo de anúncio. */
export interface ShowcaseGroup {
  id: string
  label: string
  /** Frase curta sob o nome do grupo. */
  text: string
  /** Âncora do grupo, para sitelinks e URL final por grupo de anúncio. */
  anchor: string
  /** Vai para o campo "Interesse" do formulário. Vazio usa o nome do grupo. */
  interesse?: string
}

export interface ShowcaseItem {
  id: string
  /** id de um grupo de `groups`. */
  group: string
  /** Vai para o campo "Interesse" do formulário. */
  title: string
  /** O mesmo título, quebrado como aparece no cartão: uma ou duas linhas. */
  titleLines: readonly string[]
  /** 1 frase, 50–90 caracteres. */
  description: string
  photo: Photo
}

/** Opção do campo "Interesse" para quem não sabe a versão. */
export const AJUDA = 'Ajuda para escolher a versão'

export const showcase = {
  eyebrow: 'Soluções Parker',
  title: 'NITROSource: nitrogênio gerado no local de consumo',
  text: 'Gerador PSA da Parker, em duas versões. A escolha parte da pureza, da vazão e da pressão que o seu processo exige.',
  groups: [
    {
      id: 'nitrosource',
      label: 'Gerador NITROSource',
      text: 'Pureza de 95% a 99,9995%, controle de qualidade do gás e monitoramento remoto.',
      anchor: 'nitrosource',
    },
    {
      id: 'dimensionar',
      label: 'Compact ou Plus?',
      text: 'Geração local conforme pureza, vazão e pressão. Envie os dados e avalie sua aplicação.',
      anchor: 'dimensionar',
      interesse: AJUDA,
    },
  ],
  items: [
    {
      id: 'compact',
      group: 'nitrosource',
      title: 'NITROSource Compact',
      titleLines: ['NITROSource', 'Compact'],
      description: 'Geração PSA compacta para consumos menores, conforme pureza.',
      photo: { src: produto1, alt: 'Gerador de nitrogênio Parker NITROSource Compact' },
    },
    {
      id: 'plus',
      group: 'nitrosource',
      title: 'NITROSource Plus',
      titleLines: ['NITROSource', 'Plus'],
      description: 'Geração PSA modular de 3,5 a 155\u00a0m³/h, conforme a pureza.',
      photo: {
        src: produto2,
        alt: 'Conjunto modular de geradores de nitrogênio Parker NITROSource',
      },
    },
  ],
} as const satisfies {
  eyebrow: string
  title: string
  text: string
  groups: readonly ShowcaseGroup[]
  items: readonly ShowcaseItem[]
}
