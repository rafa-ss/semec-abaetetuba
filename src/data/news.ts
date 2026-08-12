/**
 * MOCK — Notícias demonstrativas.
 * Substituir este arquivo por consumo de API (GET /noticias).
 */
import type { NewsItem } from '@/types'

export const news: NewsItem[] = [
  {
    id: 'n-01',
    slug: 'formacao-continuum-docente-ilhas',
    title: 'Formação continua percorre escolas das ilhas no segundo semestre',
    excerpt:
      'Equipes pedagógicas iniciam ciclo de estudos sobre alfabetização e organização do tempo escolar em comunidades ribeirinhas.',
    content: [
      'DADO DEMONSTRATIVO. Esta notícia é fictícia e serve apenas para validar o layout do portal.',
      'A Secretaria Municipal de Educação de Abaetetuba organiza um ciclo de formação continuada voltado a professoras e professores que atuam em escolas das ilhas e das comunidades de estrada.',
      'A proposta articula alfabetização, gestão da sala multisseriada e o calendário escolar ajustado ao ritmo das águas — sem apresentar, neste protótipo, dados oficiais de frequência ou de carga horária.',
      'As próximas etapas do ciclo serão divulgadas na agenda de eventos deste portal quando a integração com o calendário institucional estiver disponível.',
    ],
    category: 'Formação',
    publishedAt: '2026-07-28',
    image: '/images/noticia-formacao.jpg',
    imageAlt: 'Grupo de professoras e professores em formação continuada em sala de aula',
    featured: true,
  },
  {
    id: 'n-02',
    slug: 'reabertura-escola-comunidade-demonstrativa',
    title: 'Escola de comunidade ribeirinha é reaberta após reforma demonstrativa',
    excerpt:
      'Unidade fictícia volta a receber turmas de Educação Infantil e Anos Iniciais após intervenções de infraestrutura.',
    content: [
      'DADO DEMONSTRATIVO. Nenhuma escola real está sendo identificada nesta matéria.',
      'O protótipo apresenta o fluxo de uma notícia de reabertura: contexto da obra, público atendido e próximos passos de acompanhamento pedagógico.',
      'Quando o portal for integrado ao backend, esta página passará a exibir comunicados oficiais da assessoria de comunicação da SEMEC.',
    ],
    category: 'Infraestrutura',
    publishedAt: '2026-07-18',
    image: '/images/noticia-inauguracao.jpg',
    imageAlt: 'Fachada de escola municipal recém-reformada com famílias reunidas',
    featured: true,
  },
  {
    id: 'n-03',
    slug: 'cardapio-alimentacao-escolar-agosto',
    title: 'Cardápio da alimentação escolar de agosto entra em consulta pública interna',
    excerpt:
      'Equipe de nutrição apresenta proposta de cardápio com alimentos da sociobiodiversidade amazônica.',
    content: [
      'DADO DEMONSTRATIVO. O cardápio citado não é um documento oficial.',
      'A seção ilustra como o portal poderá publicar cardápios, comunicados às famílias e orientações sobre a alimentação escolar.',
      'Ingredientes típicos da região — açaí, peixe, farinha, frutas da estação — aparecem apenas como referência cultural, sem valor normativo.',
    ],
    category: 'Alimentação',
    publishedAt: '2026-07-12',
    image: '/images/noticia-merenda.jpg',
    imageAlt: 'Crianças em refeitório escolar durante a merenda',
  },
  {
    id: 'n-04',
    slug: 'sala-recursos-atendimento-educacional-especializado',
    title: 'Salas de recursos ampliam o Atendimento Educacional Especializado',
    excerpt:
      'Rede municipal organiza itinerário de apoio a estudantes público da educação especial.',
    content: [
      'DADO DEMONSTRATIVO. Quantitativos e unidades citados neste texto são ilustrativos.',
      'A matéria descreve o papel das salas de recursos multifuncionais e do trabalho colaborativo entre professoras do AEE e do ensino comum.',
      'Famílias interessadas deverão, na versão oficial, procurar a coordenação de educação inclusiva pelos canais institucionais.',
    ],
    category: 'Inclusão',
    publishedAt: '2026-07-04',
    image: '/images/noticia-inclusiva.jpg',
    imageAlt: 'Professora auxiliando estudante em cadeira de rodas em sala de aula inclusiva',
  },
  {
    id: 'n-05',
    slug: 'tempo-certo-alfabetizar-anos-iniciais',
    title: 'Programa de alfabetização reforça o acompanhamento dos Anos Iniciais',
    excerpt:
      'Escolas da zona urbana e das ilhas recebem materiais e rotina de observação da aprendizagem.',
    content: [
      'DADO DEMONSTRATIVO. Não se trata de um programa oficial nomeado.',
      'O texto serve para mostrar como o portal poderá comunicar ações de alfabetização, formação e monitoramento pedagógico.',
    ],
    category: 'Rede municipal',
    publishedAt: '2026-06-26',
    image: '/images/noticia-alfabetizacao.jpg',
    imageAlt: 'Criança apontando letras em um livro durante atividade de alfabetização',
  },
  {
    id: 'n-06',
    slug: 'rotas-transporte-escolar-fluvial',
    title: 'Rotas do transporte escolar fluvial são reorganizadas para o segundo semestre',
    excerpt:
      'Mapa demonstrativo de rotas busca reduzir tempo de deslocamento entre comunidades e escolas-polo.',
    content: [
      'DADO DEMONSTRATIVO. As rotas, horários e embarcações desta notícia são fictícios.',
      'A publicação ilustra o canal futuro de avisos sobre o transporte escolar terrestre e fluvial da rede municipal.',
    ],
    category: 'Eventos',
    publishedAt: '2026-06-15',
    image: '/images/noticia-transporte.jpg',
    imageAlt: 'Embarcação escolar azul e branca transportando estudantes pelo rio',
  },
]
