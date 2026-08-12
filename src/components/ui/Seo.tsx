import { Helmet } from 'react-helmet-async'

interface SeoProps {
  title: string
  description?: string
  path?: string
}

export function Seo({ title, description, path = '/' }: SeoProps) {
  const fullTitle = title.includes('SEMEC') ? title : `${title} — SEMEC Abaetetuba`
  const desc =
    description ??
    'Portal institucional da Secretaria Municipal de Educação de Abaetetuba. Rede municipal, serviços, notícias e transparência.'

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="pt_BR" />
      <link rel="canonical" href={path} />
    </Helmet>
  )
}
