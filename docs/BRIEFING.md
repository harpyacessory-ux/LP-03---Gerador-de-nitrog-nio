# Registro da LP — PROFILTRO, gerador de nitrogênio (LP 03)

Este arquivo registra de onde veio cada coisa e onde a página se afasta do padrão, para o projeto ser retomado sem a conversa que o originou. O briefing do cliente e os originais ficam fora do repositório, que é público.

## Origem

| Campo               | Valor                                                                                                   |
| ------------------- | ------------------------------------------------------------------------------------------------------- |
| Ficha de execução   | `docs/FICHA-LP.md`, de 23/12/2026, validada por `npm run ficha`                                         |
| Material do cliente | Briefing organizado da LP 03 (22/12/2026) e pacote de imagens, fora do git                              |
| Layout              | O mesmo da LP 01 (Filtração e drenos), a pedido do responsável: estrutura igual, conteúdo novo          |
| Padrão              | B2 LP Starter 2.8.0. O briefing cita a 2.9.0, que não existe no starter                                 |
| Fora desta execução | Grupos Refrigeração e Adsorção (LP 02) e as demais LPs                                                  |
| Publicação          | Vercel, projeto `lp-03-profiltro`; branch `wp-build` gerada pelo GitHub Actions para o plugin WordPress |

## Campanha

| Campo                        | Valor                                                                                                  |
| ---------------------------- | ------------------------------------------------------------------------------------------------------ |
| Campanha                     | 02 Secadores e geração de nitrogênio, grupo Gerador de nitrogênio                                      |
| Palavra-chave principal      | `gerador nitrogênio industrial`, na forma "gerador de nitrogênio industrial": no H1 e no título da aba |
| Área atendida                | Estado de São Paulo: provas do topo, selo e texto da cotação e descrição para buscadores               |
| URL do anúncio               | `/gerador-nitrogenio` abre a mesma página                                                              |
| Negativas e claims proibidos | `campaign` em `src/data/site.ts`; o `check:lp` falha se um claim proibido entrar na página             |

| Família                         | Bloco que responde                                | Situação           |
| ------------------------------- | ------------------------------------------------- | ------------------ |
| produto, modelo, marca          | vitrine e tabela técnica                          | coberta            |
| geração local                   | diferenciais e card "Depender menos de cilindros" | coberta            |
| alimentos                       | aplicações                                        | coberta            |
| fornecedor, cotação e reposição | dados para enviar, selos e formulário             | coberta            |
| preço                           | pergunta "Qual o retorno?", sem valores           | **lacuna parcial** |

## Regras de texto

Nada de retorno, economia ou payback; nada de conformidade para alimentos e fármacos sem o documento; nada do depoimento do cliente inglês da Parker nem do gráfico de custo contra cilindros.

## Topo da página

Mesmo desenho da LP 01, com o título e o subtítulo do briefing. "Atendimento exclusivo para indústrias", do briefing, virou "Atendimento B2B para indústrias": "exclusivo" está nos claims proibidos.

Os cinco cards de "O que você precisa resolver?" saem das aplicações e da dor do briefing, e já preenchem o "Interesse" na cotação.

## Vitrine

A oferta é um produto em duas versões, e o padrão pede pelo menos seis itens. Para manter o layout, a vitrine tem dois cards grandes e um card azul para quem não sabe qual versão pedir. O mínimo do contrato foi baixado para 2 em `lp.manifest.json`.

A leitura de que a série P da ficha é a Plus ainda depende do cliente.

## Tabela e dados para a cotação

Nove modelos da série P, com a vazão em quatro níveis de oxigênio residual. O cabeçalho da tabela ganhou uma segunda linha, para as quatro colunas dividirem o mesmo título. A ficha traz outros dez níveis de pureza, que ficaram fora. Os seis dados para a cotação são os do briefing.

## Aplicações e perguntas

Os quatro textos e as quatro perguntas são os do briefing.

## Diferenciais

O título é a frase de autoridade do briefing. O parágrafo resume a dependência de fornecimento externo.

## Cotação e rodapé

Iguais aos da LP 01. Mudam as opções de "Interesse" e o exemplo do campo técnico. No WordPress, o formulário do plugin entra dentro do cartão branco: se ele trouxer fundo ou borda próprios, desligue no plugin.

## Emendas entre as seções

Cada seção termina com os cantos de baixo em curva, e a seguinte sobe por trás dela. Para criar outra: `seam-end` e um `z-index` maior na seção de cima; `seam-start` na de baixo. O raio é o `--spacing-seam`, em `src/styles/global.css`.

## Desvios do padrão

Os componentes redesenhados vêm da LP 01. Nenhum botão leva ao WhatsApp: todo CTA é link para `#cotacao`. O CTA secundário é "Enviar consumo de nitrogênio".

### Chat e formulário na Vercel

Os dois shortcodes dependem do plugin de atendimento do WordPress. Na Vercel ele não roda, e o visitante veria o texto do shortcode. Por isso `src/pages/index.astro` escolhe pela variável `VERCEL`, que só existe na build da Vercel:

| Build                       | Chat, abaixo dos cards do topo    | Seção de cotação                               |
| --------------------------- | --------------------------------- | ---------------------------------------------- |
| Vercel                      | Nada                              | `provisorio/FormCotacao.astro` + `api/lead.js` |
| Qualquer outra (`wp-build`) | `[atendimento_chat id="default"]` | `[atendimento_form id="default-form"]`         |

Os valores dos shortcodes são os padrões do plugin: o briefing não informou outros.

## Imagens

| Arquivo em `src/assets`                  | Origem                                                                                |
| ---------------------------------------- | ------------------------------------------------------------------------------------- |
| `vitrine/produto-1.png`, `produto-2.png` | Pacote do cliente, recortadas rente: NITROSource Compact e conjunto modular           |
| `LOGO.png`                               | A mesma da LP 01, do catálogo em PDF do site da PROFILTRO                             |
| `heroBg.jpg`, `diferenciais/cenario.jpg` | **Ilustrativas:** os mesmos ambientes da LP 01                                        |
| `heroProdutos.png`                       | **Montagem:** NITROSource Compact e NITROSource, com sombra                           |
| `diferenciais/pessoa.png`                | **Montagem:** NITROSource Compact (vista lateral) e NITROSource, com sombra e reflexo |
| `aplicacoes/aplicacao-1, 2, 3.png`       | Fotos do site da PROFILTRO, só recortadas: seleção de maçãs, envase e laboratório     |
| `aplicacoes/aplicacao-4.png`             | **Montagem:** NITROSource Compact e NITROSource sobre ambiente desfocado              |
| `og.jpg`                                 | Imagem de compartilhamento, com a arte e o título do topo                             |

As montagens são ilustrativas: não mostram uma instalação da PROFILTRO, e o tamanho de um produto ao lado do outro não está em escala. Troque pelas fotos reais quando o cliente enviar.

## Conflitos com o padrão

| O que o material pedia                                   | O que entrou no lugar                                            |
| -------------------------------------------------------- | ---------------------------------------------------------------- |
| CTA "Solicitar avaliação técnica" e "Enviar solicitação" | "Solicite sua cotação", o vocabulário do padrão                  |
| Formulário com campos definidos na página                | Shortcode no WordPress; na Vercel, o provisório com esses campos |
| Telefone, e-mail e WhatsApp no bloco do formulário       | Nada: não entram na página                                       |
| Navegação por âncoras                                    | Sem menu; as âncoras existem só para sitelinks                   |

## Pendências

| O que falta                                                                         | Quem resolve      |
| ----------------------------------------------------------------------------------- | ----------------- |
| **Destino dos leads** (plugin no WordPress ou `LEAD_WEBHOOK_URL` na Vercel)         | agência           |
| Valores dos shortcodes de chat e formulário                                         | agência           |
| Domínio e URL final (`site.url` ainda é o endereço da Vercel)                       | cliente           |
| Medição: `PUBLIC_GTM_ID` na Vercel                                                  | agência           |
| Dados técnicos do NITROSource Compact e confirmação de que a série P é a Plus       | cliente           |
| Declaração de conformidade para alimentos e fármacos, se quiser usar essa afirmação | cliente           |
| Clientes da PROFILTRO que usam o NITROSource e autorizam aparecer                   | cliente           |
| Documento de autorização de uso da marca Parker                                     | cliente           |
| Fotos reais de aplicação e de instalação, vetor da logo e CEP                       | cliente           |
| Pergunta sobre preço, família sem resposta na página                                | cliente e agência |

## Estado da entrega

- [x] `check:lp`, lint, prettier, tipos e as duas builds passam em 23/12/2026
- [x] Padrão B2 versão `2.8.0`
- [ ] Destino dos leads configurado

Aviso aceito no `check:lp`: a nota da tabela tem 114 caracteres.

`npm run ficha` e `npm run verify` usam a biblioteca `LP-STARTER-B2`, que não acompanha este repositório. Sem ela, rode as etapas do CI: `check:lp`, `lint`, `format:check` e `build`.
