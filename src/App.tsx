import { Route, Routes } from 'react-router-dom'
import { MainLayout } from '@/components/layout/MainLayout'
import { BuscaPage } from '@/pages/BuscaPage'
import { ContatoPage } from '@/pages/ContatoPage'
import { DocumentoDetalhePage } from '@/pages/DocumentoDetalhePage'
import { DocumentosPage } from '@/pages/DocumentosPage'
import { EscolaDetalhePage } from '@/pages/EscolaDetalhePage'
import { HomePage } from '@/pages/HomePage'
import { InstitucionalPage } from '@/pages/InstitucionalPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { NoticiaDetalhePage } from '@/pages/NoticiaDetalhePage'
import { NoticiasPage } from '@/pages/NoticiasPage'
import { RedeMunicipalPage } from '@/pages/RedeMunicipalPage'
import { ServicoDetalhePage } from '@/pages/ServicoDetalhePage'
import { ServicosPage } from '@/pages/ServicosPage'
import { TransparenciaPage } from '@/pages/TransparenciaPage'

export function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="institucional" element={<InstitucionalPage />} />
        <Route path="rede-municipal" element={<RedeMunicipalPage />} />
        <Route path="escolas/:id" element={<EscolaDetalhePage />} />
        <Route path="servicos" element={<ServicosPage />} />
        <Route path="servicos/:slug" element={<ServicoDetalhePage />} />
        <Route path="noticias" element={<NoticiasPage />} />
        <Route path="noticias/:id" element={<NoticiaDetalhePage />} />
        <Route path="documentos" element={<DocumentosPage />} />
        <Route path="documentos/:id" element={<DocumentoDetalhePage />} />
        <Route path="transparencia" element={<TransparenciaPage />} />
        <Route path="contato" element={<ContatoPage />} />
        <Route path="busca" element={<BuscaPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
