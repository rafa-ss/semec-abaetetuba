/**
 * MOCK — Agenda institucional demonstrativa.
 */
import type { EventItem } from '@/types'

export const events: EventItem[] = [
  {
    id: 'ev-01',
    title: 'Formação de professoras alfabetizadoras',
    date: '2026-08-18',
    time: '8h às 12h',
    location: 'Auditório da SEMEC — [endereço a inserir]',
    type: 'Formação',
    description: 'Encontro demonstrativo sobre práticas de alfabetização em turmas multisseriadas.',
  },
  {
    id: 'ev-02',
    title: 'Reunião do Conselho Municipal de Educação',
    date: '2026-08-22',
    time: '9h',
    location: 'Sala de reuniões — [local a inserir]',
    type: 'Reunião',
    description: 'Pauta demonstrativa: calendário complementar e pareceres em tramitação.',
  },
  {
    id: 'ev-03',
    title: 'Conferência municipal de educação — etapa preparatória',
    date: '2026-09-05',
    time: '8h às 17h',
    location: 'Espaço cultural — [local a inserir]',
    type: 'Conferência',
    description: 'Atividade fictícia para ilustrar a agenda de participação social.',
  },
  {
    id: 'ev-04',
    title: 'Mostra pedagógica das ilhas',
    date: '2026-09-19',
    time: '14h às 18h',
    location: 'Escola-polo — [unidade a inserir]',
    type: 'Atividade pedagógica',
    description: 'Exposição demonstrativa de experiências de escolas ribeirinhas.',
  },
  {
    id: 'ev-05',
    title: 'Roda de conversa com o CAE',
    date: '2026-08-28',
    time: '15h',
    location: 'Sede da SEMEC — [endereço a inserir]',
    type: 'Reunião',
    description: 'Escuta demonstrativa sobre cardápio e merenda escolar.',
  },
]
