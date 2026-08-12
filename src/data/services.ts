/**
 * MOCK — Catálogo de serviços ao cidadão.
 * Fluxos reais (matrícula, protocolos) serão ligados ao backend depois.
 */
import type { QuickAccessItem, ServiceItem } from '@/types'

export const services: ServiceItem[] = [
  {
    id: 's-01',
    slug: 'matricula',
    title: 'Matrícula e rematrícula',
    shortDescription: 'Orientações para ingresso e continuidade na rede municipal.',
    description:
      'Serviço demonstrativo. Na versão oficial, este fluxo conduzirá à matrícula on-line, à consulta de vagas e à emissão de comprovantes.',
    audience: 'Famílias de estudantes da Educação Infantil ao Ensino Fundamental e EJA.',
    howTo: [
      'Reúna documentos do estudante e do responsável — lista oficial a ser publicada.',
      'Procure a escola de referência ou utilize o formulário eletrônico (quando disponível).',
      'Aguarde a confirmação da unidade de ensino.',
    ],
    icon: 'ClipboardPen',
    href: '/servicos/matricula',
    highlight: true,
  },
  {
    id: 's-02',
    slug: 'calendario-escolar',
    title: 'Calendário escolar',
    shortDescription: 'Datas do ano letivo, formações e recessos da rede.',
    description:
      'Consulta demonstrativa ao calendário da rede municipal. O arquivo oficial deverá ser publicado na seção de documentos.',
    audience: 'Comunidade escolar.',
    howTo: [
      'Consulte o calendário vigente na biblioteca de documentos.',
      'Verifique comunicados de alteração em caso de interdição fluvial ou calendário especial.',
    ],
    icon: 'CalendarDays',
    href: '/servicos/calendario-escolar',
    highlight: true,
  },
  {
    id: 's-03',
    slug: 'transporte-escolar',
    title: 'Transporte escolar',
    shortDescription: 'Rotas terrestres e fluviais para acesso às escolas.',
    description:
      'Canal demonstrativo de informações sobre o transporte escolar da rede, incluindo deslocamento por rabetas e ônibus.',
    audience: 'Estudantes da zona rural e das ilhas.',
    howTo: [
      'A escola de origem registra a demanda de transporte.',
      'A coordenação de transporte organiza rotas conforme a disponibilidade da frota.',
      'Alterações de rota são comunicadas às famílias.',
    ],
    icon: 'Ship',
    href: '/servicos/transporte-escolar',
  },
  {
    id: 's-04',
    slug: 'alimentacao-escolar',
    title: 'Alimentação escolar',
    shortDescription: 'Cardápios, merenda e participação social no CAE.',
    description:
      'Espaço demonstrativo sobre o Programa de Alimentação Escolar no município, com ênfase em alimentos da sociobiodiversidade.',
    audience: 'Famílias, conselheiros e profissionais da rede.',
    howTo: [
      'Consulte o cardápio mensal quando publicado.',
      'Encaminhe sugestões ao Conselho de Alimentação Escolar pelos canais institucionais.',
    ],
    icon: 'UtensilsCrossed',
    href: '/servicos/alimentacao-escolar',
  },
  {
    id: 's-05',
    slug: 'documentos-escolares',
    title: 'Documentos escolares',
    shortDescription: 'Declarações, históricos e transferências.',
    description:
      'Serviço demonstrativo para solicitação de documentos escolares. A emissão real dependerá da escola de origem e, futuramente, de protocolo eletrônico.',
    audience: 'Estudantes, responsáveis e ex-alunos da rede.',
    howTo: [
      'Identifique a última escola frequentada.',
      'Solicite o documento na secretaria da unidade ou pelo protocolo futuro.',
      'Acompanhe o prazo informado pela escola.',
    ],
    icon: 'FileText',
    href: '/servicos/documentos-escolares',
  },
  {
    id: 's-06',
    slug: 'ouvidoria',
    title: 'Ouvidoria da Educação',
    shortDescription: 'Elogios, sugestões, reclamações e denúncias.',
    description:
      'Canal demonstrativo de escuta da comunidade escolar. Nenhuma manifestação é registrada neste protótipo.',
    audience: 'Qualquer cidadão.',
    howTo: [
      'Descreva o fato com data, local e, se possível, unidade envolvida.',
      'Envie pelo formulário de contato ou pelos canais oficiais a serem publicados.',
      'Guarde o número de protocolo quando o sistema estiver ativo.',
    ],
    icon: 'MessageSquareWarning',
    href: '/servicos/ouvidoria',
  },
  {
    id: 's-07',
    slug: 'educacao-inclusiva',
    title: 'Educação inclusiva',
    shortDescription: 'Atendimento Educacional Especializado e acessibilidade.',
    description:
      'Informações demonstrativas sobre o AEE, salas de recursos e articulação com saúde e assistência.',
    audience: 'Famílias de estudantes público da educação especial.',
    howTo: [
      'Procure a coordenação pedagógica da escola.',
      'Solicite avaliação e plano de atendimento educacional especializado.',
    ],
    icon: 'Accessibility',
    href: '/servicos/educacao-inclusiva',
  },
  {
    id: 's-08',
    slug: 'consulta-escolas',
    title: 'Consulta à rede de escolas',
    shortDescription: 'Encontre unidades por zona, modalidade e nome.',
    description:
      'Busca local no cadastro demonstrativo de escolas da rede municipal.',
    audience: 'Famílias e pesquisadores.',
    howTo: ['Acesse a Rede Municipal', 'Filtre por zona ou modalidade', 'Abra a ficha da escola'],
    icon: 'School',
    href: '/rede-municipal',
    highlight: true,
  },
]

export const quickAccess: QuickAccessItem[] = [
  {
    id: 'q-01',
    title: 'Matrícula',
    description: 'Ingresso e rematrícula na rede',
    href: '/servicos/matricula',
    icon: 'ClipboardPen',
  },
  {
    id: 'q-02',
    title: 'Calendário escolar',
    description: 'Datas do ano letivo',
    href: '/servicos/calendario-escolar',
    icon: 'CalendarDays',
  },
  {
    id: 'q-03',
    title: 'Escolas',
    description: 'Rede urbana, rural e das ilhas',
    href: '/rede-municipal',
    icon: 'School',
  },
  {
    id: 'q-04',
    title: 'Transporte escolar',
    description: 'Rotas terrestres e fluviais',
    href: '/servicos/transporte-escolar',
    icon: 'Ship',
  },
  {
    id: 'q-05',
    title: 'Alimentação escolar',
    description: 'Cardápio e merenda',
    href: '/servicos/alimentacao-escolar',
    icon: 'UtensilsCrossed',
  },
  {
    id: 'q-06',
    title: 'Documentos',
    description: 'Portarias, editais e atos',
    href: '/documentos',
    icon: 'Files',
  },
  {
    id: 'q-07',
    title: 'Transparência',
    description: 'Receitas, contratos e contas',
    href: '/transparencia',
    icon: 'Scale',
  },
  {
    id: 'q-08',
    title: 'Ouvidoria',
    description: 'Fale com a SEMEC',
    href: '/servicos/ouvidoria',
    icon: 'MessageSquareWarning',
  },
]
