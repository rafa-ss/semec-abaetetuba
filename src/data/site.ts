/**
 * Dados institucionais de apresentação.
 * Campos entre colchetes ou marcados como demonstrativos
 * DEVEM ser substituídos por informações oficiais.
 */
export const site = {
  name: 'SEMEC Abaetetuba',
  fullName: 'Secretaria Municipal de Educação de Abaetetuba',
  shortName: 'SEMEC',
  city: 'Abaetetuba',
  state: 'Pará',
  tagline: 'Educação que navega com o território',
  description:
    'A Secretaria Municipal de Educação de Abaetetuba organiza, regula e fortalece a rede pública de ensino no continente, nas estradas e nas ilhas do município.',
  address: '[Endereço da sede da SEMEC a ser inserido], Abaetetuba — PA',
  phone: '[Telefone institucional a ser inserido]',
  email: '[e-mail institucional a ser inserido]',
  hours: 'Segunda a sexta, das 8h às 14h — horário demonstrativo',
  cnpj: '[CNPJ institucional a ser inserido]',
  social: {
    instagram: '#',
    facebook: '#',
    youtube: '#',
  },
} as const

export const navItems = [
  { label: 'Início', href: '/' },
  { label: 'Institucional', href: '/institucional' },
  { label: 'Rede Municipal', href: '/rede-municipal' },
  { label: 'Serviços', href: '/servicos' },
  { label: 'Notícias', href: '/noticias' },
  { label: 'Documentos', href: '/documentos' },
  { label: 'Transparência', href: '/transparencia' },
  { label: 'Contato', href: '/contato' },
] as const
