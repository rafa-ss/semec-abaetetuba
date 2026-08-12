/**
 * MOCK — Programas e eixos da política educacional municipal.
 */
import type { ProgramItem } from '@/types'

export const programs: ProgramItem[] = [
  {
    id: 'p-01',
    title: 'Educação Infantil',
    description: 'Cuidado e educação de bebês e crianças em creches e pré-escolas da rede, no continente e nas ilhas.',
    audience: 'Crianças de 0 a 5 anos',
    icon: 'Baby',
  },
  {
    id: 'p-02',
    title: 'Educação Inclusiva',
    description: 'AEE, salas de recursos e articulação para garantir a presença, a participação e a aprendizagem de todos.',
    audience: 'Estudantes público da educação especial',
    icon: 'Accessibility',
  },
  {
    id: 'p-03',
    title: 'Educação Integral',
    description: 'Ampliação de jornadas e territórios educativos, respeitando o tempo das águas e da comunidade.',
    audience: 'Estudantes do Ensino Fundamental',
    icon: 'Sun',
  },
  {
    id: 'p-04',
    title: 'Formação de Professores',
    description: 'Estudo coletivo, acompanhamento pedagógico e valorização de quem ensina na cidade, na estrada e no rio.',
    audience: 'Profissionais da rede',
    icon: 'GraduationCap',
  },
  {
    id: 'p-05',
    title: 'Alimentação Escolar',
    description: 'Merenda adequada, compras da agricultura familiar e alimentos da sociobiodiversidade amazônica.',
    audience: 'Toda a rede municipal',
    icon: 'UtensilsCrossed',
  },
  {
    id: 'p-06',
    title: 'Transporte Escolar',
    description: 'Acesso às escolas por ônibus, vans e embarcações, com atenção à segurança nas rotas fluviais.',
    audience: 'Zona rural e ilhas',
    icon: 'Ship',
  },
  {
    id: 'p-07',
    title: 'Educação de Jovens e Adultos',
    description: 'Conclusão da Educação Básica para quem o rio, o trabalho ou a vida interromperam o percurso escolar.',
    audience: 'Jovens, adultos e idosos',
    icon: 'Users',
  },
]
