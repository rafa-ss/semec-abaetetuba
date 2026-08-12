/**
 * MOCK — Textos institucionais.
 * Autoridades e contatos permanecem como placeholders.
 */
import type { Department } from '@/types'

export const mission =
  'Garantir o direito à educação pública, gratuita e de qualidade às crianças, adolescentes, jovens e adultos de Abaetetuba, reconhecendo o rio, a floresta e as comunidades como parte do currículo.'

export const vision =
  'Ser reconhecida como uma secretaria que organiza a rede com transparência, escuta as ilhas e a cidade com a mesma atenção e forma profissionais capazes de ensinar no território amazônico.'

export const values = [
  {
    title: 'Direito à educação',
    text: 'Cada estudante, em qualquer ilha ou ramal, deve encontrar escola, transporte e merenda.',
  },
  {
    title: 'Pertencimento amazônico',
    text: 'A cultura do miriti, dos rios e das comunidades ribeirinhas informa o projeto pedagógico.',
  },
  {
    title: 'Valorização profissional',
    text: 'Quem ensina na cidade e quem ensina no rio merece formação, escuta e condições de trabalho.',
  },
  {
    title: 'Transparência',
    text: 'Dados, atos e recursos da educação municipal devem ser públicos e compreensíveis.',
  },
  {
    title: 'Inclusão',
    text: 'A escola é de todas as pessoas — com deficiência, neurodivergentes, trabalhadores, idosos.',
  },
  {
    title: 'Participação',
    text: 'Conselhos, grêmios, famílias e comunidades ajudam a decidir o rumo da rede.',
  },
]

export const departments: Department[] = [
  {
    id: 'dep-01',
    name: 'Gabinete da Secretaria',
    description: 'Coordenação geral da política educacional municipal. Titular: [Nome da Secretária(o)].',
  },
  {
    id: 'dep-02',
    name: 'Departamento de Ensino',
    description: 'Currículo, formação, avaliação e acompanhamento das unidades. Responsável: [Nome a inserir].',
  },
  {
    id: 'dep-03',
    name: 'Departamento de Gestão Escolar',
    description: 'Organização da rede, matrícula e regimentos. Responsável: [Nome a inserir].',
  },
  {
    id: 'dep-04',
    name: 'Alimentação Escolar',
    description: 'Cardápio, merenda e articulação com o CAE. Responsável: [Nome a inserir].',
  },
  {
    id: 'dep-05',
    name: 'Transporte Escolar',
    description: 'Rotas terrestres e fluviais. Responsável: [Nome a inserir].',
  },
  {
    id: 'dep-06',
    name: 'Educação Inclusiva',
    description: 'AEE e acessibilidade pedagógica. Responsável: [Nome a inserir].',
  },
]

export const aboutParagraphs = [
  'A Secretaria Municipal de Educação de Abaetetuba (SEMEC) é o órgão da Administração Municipal responsável por planejar, executar e avaliar a política de Educação Infantil, Ensino Fundamental e modalidades da rede pública municipal.',
  'O município reúne sede urbana, comunidades de estrada e um extenso território de ilhas no baixo Tocantins. Essa geografia exige calendários, transporte e formação docente pensados a partir dos rios — e não apenas a partir do asfalto.',
  'Este portal é um protótipo de comunicação institucional. Textos, números e autoridades aqui apresentados são estruturais: nomes reais, atos oficiais e estatísticas do censo deverão ser inseridos pela equipe da SEMEC antes de qualquer publicação oficial.',
]
