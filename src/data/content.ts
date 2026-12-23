/**
 * COPY DA ESTRUTURA FIXA.
 *
 * Só o que aparece em Header, Hero, Cotação e Footer — as quatro peças presentes
 * em toda LP do padrão. O copy das seções do meio vive em
 * `src/data/sections/<slug>.ts`, um arquivo por seção escolhida da biblioteca.
 *
 * Transcrito da ficha de execução (`docs/FICHA-LP.md`), campo `conteudo`. O conteúdo
 * que vem no template é o exemplo de referência, com imagens placeholder.
 */
import type { IconName } from './icons'
import type { Photo } from './types'

import heroBg from '@assets/heroBg.jpg'
import heroProdutos from '@assets/heroProdutos.png'

/* ------------------------------------------------------------------ tipos */

export interface HeroPoint {
  icon: IconName
  line1: string
  line2: string
}

export interface TrustItem {
  icon: IconName
  label: string
}

export interface Need {
  id: string
  icon: IconName
  line1: string
  line2: string
  /** Opção do campo "Interesse" do formulário. */
  interesse: string
}

/* ----------------------------------------------------------- vocabulário */

/** Vocabulário fixo de CTA (PROMPT-PADRAO-LP, item 8). Não variar. */
export const cta = {
  primary: 'Solicite sua cotação',
  primaryShort: 'Cotação',
  /** Texto pedido no briefing (hero, item 7), no lugar de "Identifique seu produto". */
  secondary: 'Enviar consumo de nitrogênio',
} as const

/* ------------------------------------------------------------------ header */

export const header = {
  tagline: 'Geração de nitrogênio',
} as const

/* -------------------------------------------------------------------- hero */

/** Quebras do H1 a partir de tablet; no celular o texto corre livre. */
const titleLines = ['Gerador de nitrogênio', 'industrial Parker', 'NITROSource'] as const

/** Mesmo topo da LP 01 (docs/BRIEFING.md, "Topo da página"), com os textos do briefing da LP 03. */
export const hero = {
  eyebrow: 'Geração de nitrogênio em Jundiaí, SP',
  title: titleLines.join(' '),
  titleLines,
  /** Trecho do H1 em azul. */
  titleHighlight: 'nitrogênio',
  text: 'Geração PSA no local de consumo, com pureza de 95% a 99,9995% conforme a vazão e a pressão da sua operação.',
  audience: { icon: 'factory', label: 'Atendimento B2B para indústrias' },
  /** Selo sobre a foto: segunda parte em destaque. */
  tag: ['Soluções', 'Parker'],
  banner: { src: heroBg, alt: 'Tubulação de ar comprimido em ambiente industrial' },
  products: {
    src: heroProdutos,
    alt: 'Geradores de nitrogênio Parker NITROSource Compact e NITROSource',
  },
  points: [
    { icon: 'clock', line1: '41 anos de', line2: 'experiência acumulada' },
    { icon: 'layers', line1: 'Geração PSA', line2: 'com tecnologia Parker' },
    { icon: 'pin', line1: 'Atendimento em', line2: 'todo o estado de SP' },
  ],
  /** Cada cartão leva à cotação com o campo "Interesse" já preenchido. */
  needs: {
    title: 'O que você precisa resolver?',
    items: [
      {
        id: 'fornecimento',
        icon: 'truck',
        line1: 'Depender menos',
        line2: 'de cilindros',
        interesse: 'Substituir cilindro ou líquido',
      },
      {
        id: 'alimentos',
        icon: 'box',
        line1: 'Embalagem',
        line2: 'de alimentos',
        interesse: 'Embalagem de alimentos',
      },
      {
        id: 'bebidas',
        icon: 'bottle',
        line1: 'Envase',
        line2: 'de bebidas',
        interesse: 'Envase de bebidas',
      },
      {
        id: 'farmaceutica',
        icon: 'flask',
        line1: 'Produção',
        line2: 'farmacêutica',
        interesse: 'Produção farmacêutica',
      },
      {
        id: 'materiais',
        icon: 'flame',
        line1: 'Processamento',
        line2: 'de materiais',
        interesse: 'Corte a laser e tratamento térmico',
      },
    ],
  },
} as const satisfies {
  eyebrow: string
  title: string
  titleLines: readonly string[]
  titleHighlight: string
  text: string
  audience: TrustItem
  tag: readonly [string, string]
  banner: Photo
  products: Photo
  points: readonly [HeroPoint, HeroPoint, HeroPoint]
  needs: { title: string; items: readonly [Need, Need, Need, Need, Need] }
}

/* ----------------------------------------------------------------- cotação */

export const quote = {
  eyebrow: 'Solicite sua cotação',
  title: 'Informe os dados da aplicação e solicite uma cotação técnica.',
  text: 'Atendimento B2B para especificação e reposição conforme a necessidade, em todo o estado de São Paulo.',
  trust: [
    { icon: 'sliders-wide', label: 'Seleção técnica' },
    { icon: 'factory-chimney', label: 'Atendimento B2B' },
    { icon: 'pin', label: 'Atendimento em todo o estado de SP' },
  ],
  /** Nota de LGPD exibida abaixo do formulário. */
  lgpd: `Seus dados são usados apenas para responder à sua solicitação de cotação, conforme a LGPD.`,
} as const satisfies {
  eyebrow: string
  title: string
  text: string
  trust: readonly [TrustItem, TrustItem, TrustItem]
  lgpd: string
}

/* ------------------------------------------------------------------ footer */

export const footer = {
  credit: { label: 'B2 Marketing Industrial', url: 'https://b2marketingindustrial.com.br' },
} as const
