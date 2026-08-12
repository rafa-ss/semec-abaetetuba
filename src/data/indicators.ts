/**
 * MOCK — Indicadores ilustrativos da rede.
 * NÃO são dados oficiais do município. Não citar como estatística real.
 */
import type { IndicatorItem } from '@/types'

export const indicators: IndicatorItem[] = [
  {
    id: 'i-01',
    label: 'Escolas municipais',
    value: '—',
    note: 'Quantitativo oficial a ser inserido. Valor oculto de propósito neste protótipo.',
  },
  {
    id: 'i-02',
    label: 'Estudantes atendidos',
    value: '—',
    note: 'Censo escolar oficial a ser publicado. Dado demonstrativo.',
  },
  {
    id: 'i-03',
    label: 'Profissionais da educação',
    value: '—',
    note: 'Quadro de pessoal oficial a ser inserido.',
  },
  {
    id: 'i-04',
    label: 'Comunidades atendidas',
    value: '—',
    note: 'Mapeamento de comunidades urbanas, de estrada e das ilhas a ser inserido.',
  },
]

/**
 * Números apenas para compor o layout, com rótulo explícito de mock.
 * Prefixo "~" e nota de rodapé deixam claro que não são oficiais.
 */
export const layoutIndicators: IndicatorItem[] = [
  {
    id: 'li-01',
    label: 'Escolas na demonstração',
    value: '08',
    note: 'Quantidade de fichas fictícias neste protótipo — não representa o censo municipal.',
  },
  {
    id: 'li-02',
    label: 'Zonas de atendimento',
    value: '03',
    note: 'Urbana, rural/estrada e ilhas — recortes territoriais usados na interface.',
  },
  {
    id: 'li-03',
    label: 'Eixos de política',
    value: '07',
    note: 'Programas apresentados na home são eixos ilustrativos da política educacional.',
  },
  {
    id: 'li-04',
    label: 'Serviços no catálogo',
    value: '08',
    note: 'Itens do catálogo de serviços deste frontend, ainda sem integração.',
  },
]
