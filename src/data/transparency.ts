/**
 * MOCK — Dados de transparência.
 * Valores financeiros NÃO são oficiais. Não utilizar em prestação de contas.
 */
import type { TransparencyRecord } from '@/types'

export const transparencyRecords: TransparencyRecord[] = [
  {
    id: 't-01',
    title: 'Repasse do FUNDEB — competência demonstrativa',
    type: 'Receitas',
    period: '2026-06',
    amount: 'R$ [valor a inserir]',
    status: 'Dado demonstrativo',
    summary: 'Linha ilustrativa de receita vinculada à educação. Sem valor real.',
  },
  {
    id: 't-02',
    title: 'Salário-educação — competência demonstrativa',
    type: 'Receitas',
    period: '2026-06',
    amount: 'R$ [valor a inserir]',
    status: 'Dado demonstrativo',
    summary: 'Receita ilustrativa. Substituir por integração com o portal da transparência.',
  },
  {
    id: 't-03',
    title: 'Folha de profissionais da educação',
    type: 'Despesas',
    period: '2026-07',
    amount: 'R$ [valor a inserir]',
    status: 'Dado demonstrativo',
    summary: 'Despesa ilustrativa com pessoal. Sem listagem de servidores.',
  },
  {
    id: 't-04',
    title: 'Aquisição de gêneros da merenda — processo modelo',
    type: 'Licitações',
    period: '2026-05',
    amount: 'R$ [valor a inserir]',
    status: 'Em elaboração (demo)',
    summary: 'Processo fictício para demonstrar o card de licitação.',
  },
  {
    id: 't-05',
    title: 'Contrato de transporte escolar fluvial — modelo',
    type: 'Contratos',
    period: '2026',
    amount: 'R$ [valor a inserir]',
    status: 'Vigente (demo)',
    summary: 'Instrumento fictício. Contratada e valores não são reais.',
  },
  {
    id: 't-06',
    title: 'Convênio de formação continuada — modelo',
    type: 'Convênios',
    period: '2026',
    amount: 'R$ [valor a inserir]',
    status: 'Em execução (demo)',
    summary: 'Convênio ilustrativo com instituição de ensino. Sem parceria real.',
  },
  {
    id: 't-07',
    title: 'Reforma de escola ribeirinha — obra modelo',
    type: 'Obras',
    period: '2026',
    amount: 'R$ [valor a inserir]',
    status: 'Em andamento (demo)',
    summary: 'Ficha de obra fictícia para o mural de infraestrutura.',
  },
  {
    id: 't-08',
    title: 'Prestação de contas do 1º quadrimestre — minuta',
    type: 'Prestação de contas',
    period: '2026-Q1',
    amount: '—',
    status: 'Minuta demonstrativa',
    summary: 'Espaço reservado para relatórios oficiais de gestão fiscal da educação.',
  },
]

export const transparencyTypes = [
  'Receitas',
  'Despesas',
  'Licitações',
  'Contratos',
  'Convênios',
  'Obras',
  'Prestação de contas',
] as const
