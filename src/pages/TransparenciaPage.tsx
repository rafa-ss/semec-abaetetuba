import { useMemo, useState } from 'react'
import { PageHero } from '@/components/ui/PageHero'
import { Seo } from '@/components/ui/Seo'
import { FilterChips } from '@/components/ui/FilterChips'
import { MockBanner } from '@/components/ui/MockBanner'
import { getTransparency } from '@/services/catalog'
import { transparencyTypes } from '@/data/transparency'
import type { TransparencyRecord } from '@/types'

type Filter = TransparencyRecord['type'] | 'Todas'

export function TransparenciaPage() {
  const [filter, setFilter] = useState<Filter>('Todas')
  const records = getTransparency()
  const visible = useMemo(
    () => (filter === 'Todas' ? records : records.filter((item) => item.type === filter)),
    [filter, records],
  )

  return (
    <>
      <Seo
        title="Transparência"
        description="Painel demonstrativo de receitas, despesas, licitações, contratos e prestação de contas da educação municipal."
        path="/transparencia"
      />
      <PageHero
        kicker="Contas públicas"
        title="Transparência"
        description="Interface institucional para a futura integração com o portal da transparência e os sistemas de contabilidade."
        crumbs={[
          { label: 'Início', href: '/' },
          { label: 'Transparência' },
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <MockBanner>
          Dados demonstrativos — integração com o sistema de transparência será implementada posteriormente. Nenhum valor financeiro desta página é oficial.
        </MockBanner>

        <div className="mt-8">
          <FilterChips
            label="Tipo"
            options={['Todas', ...transparencyTypes]}
            value={filter}
            onChange={(value) => setFilter(value as Filter)}
          />
        </div>

        <div className="table-scroll mt-8 rounded-xl border border-line bg-white">
          <table className="min-w-[720px] w-full text-left text-sm">
            <caption className="sr-only">Registros demonstrativos de transparência</caption>
            <thead className="bg-navy text-white">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Tipo
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Registro
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Período
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Valor
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Situação
                </th>
              </tr>
            </thead>
            <tbody>
              {visible.map((item) => (
                <tr key={item.id} className="border-t border-line align-top">
                  <td className="px-4 py-3 font-semibold text-tide">{item.type}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-navy">{item.title}</p>
                    <p className="text-slate">{item.summary}</p>
                  </td>
                  <td className="px-4 py-3">{item.period}</td>
                  <td className="px-4 py-3">{item.amount}</td>
                  <td className="px-4 py-3">{item.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ul className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {transparencyTypes.map((type) => (
            <li key={type} className="rounded-xl border border-line bg-white px-4 py-4">
              <p className="text-xs font-bold tracking-wide text-slate uppercase">{type}</p>
              <p className="mt-1 font-serif text-3xl text-navy">
                {records.filter((item) => item.type === type).length.toString().padStart(2, '0')}
              </p>
              <p className="text-xs text-slate">registros mock neste painel</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
