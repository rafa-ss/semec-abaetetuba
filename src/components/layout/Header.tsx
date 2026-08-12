import { useEffect, useId, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Contrast, Menu, Search, X } from 'lucide-react'
import { Logo } from '@/components/brand/Logo'
import { SearchModal } from '@/components/search/SearchModal'
import { usePreferences } from '@/hooks/usePreferences'
import { cn } from '@/lib/cn'
import { navItems, site } from '@/data/site'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { fontScale, setFontScale, highContrast, toggleContrast } = usePreferences()
  const location = useLocation()
  const navigate = useNavigate()
  const menuId = useId()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-navy-deep text-white/85">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[0.78rem] md:px-6">
          <p className="font-medium tracking-wide">
            Portal oficial · {site.fullName}
          </p>
          <div className="flex flex-wrap items-center gap-1">
            <span className="sr-only">Tamanho do texto</span>
            {(['sm', 'md', 'lg'] as const).map((scale) => (
              <button
                key={scale}
                type="button"
                onClick={() => setFontScale(scale)}
                aria-pressed={fontScale === scale}
                className={cn(
                  'rounded px-2 py-1 font-semibold',
                  fontScale === scale ? 'bg-white/15 text-white' : 'hover:bg-white/10',
                )}
                aria-label={
                  scale === 'sm' ? 'Texto menor' : scale === 'md' ? 'Texto padrão' : 'Texto maior'
                }
              >
                A{scale === 'sm' ? '−' : scale === 'lg' ? '+' : ''}
              </button>
            ))}
            <button
              type="button"
              onClick={toggleContrast}
              aria-pressed={highContrast}
              className="ml-1 inline-flex items-center gap-1 rounded px-2 py-1 hover:bg-white/10"
            >
              <Contrast className="size-3.5" aria-hidden />
              Contraste
            </button>
            <Link to="/contato" className="hidden rounded px-2 py-1 hover:bg-white/10 sm:inline">
              Atendimento
            </Link>
          </div>
        </div>
      </div>

      <div className="border-b border-navy/10 bg-paper/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-6">
          <Link to="/" className="min-w-0 rounded-md" aria-label={`${site.name} — página inicial`}>
            <Logo />
          </Link>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 text-sm font-semibold text-navy hover:bg-mist"
              aria-label="Abrir busca do portal"
            >
              <Search className="size-4" aria-hidden />
              <span className="hidden sm:inline">Buscar</span>
              <kbd className="hidden rounded border border-line bg-white px-1.5 py-0.5 text-[0.68rem] font-medium text-slate lg:inline">
                Ctrl K
              </kbd>
            </button>
            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-navy hover:bg-mist lg:hidden"
              aria-expanded={menuOpen}
              aria-controls={menuId}
              onClick={() => setMenuOpen((value) => !value)}
            >
              {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
              <span className="sr-only">{menuOpen ? 'Fechar menu' : 'Abrir menu'}</span>
            </button>
          </div>
        </div>

        <nav aria-label="Principal" className="hidden border-t border-navy/8 lg:block">
          <ul className="mx-auto flex max-w-6xl items-stretch px-4 md:px-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <NavLink
                  to={item.href}
                  end={item.href === '/'}
                  className={({ isActive }) =>
                    cn(
                      'relative flex h-12 items-center px-3 text-[0.92rem] font-semibold text-navy/80 hover:text-navy',
                      isActive && 'text-navy',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      <span
                        className={cn(
                          'absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-miriti transition-opacity',
                          isActive ? 'opacity-100' : 'opacity-0',
                        )}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {menuOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-navy-deep/45"
            aria-label="Fechar menu"
            onClick={() => setMenuOpen(false)}
          />
          <nav
            id={menuId}
            aria-label="Menu móvel"
            className="absolute top-0 right-0 h-full w-[min(22rem,92vw)] overflow-y-auto bg-paper shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-4">
              <p className="font-serif text-lg text-navy">Navegação</p>
              <button
                type="button"
                className="rounded-md p-2 hover:bg-mist"
                onClick={() => setMenuOpen(false)}
                aria-label="Fechar menu"
              >
                <X className="size-5" />
              </button>
            </div>
            <ul className="p-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <NavLink
                    to={item.href}
                    end={item.href === '/'}
                    className={({ isActive }) =>
                      cn(
                        'block rounded-md px-3 py-3 text-base font-semibold',
                        isActive ? 'bg-mist text-navy' : 'text-navy/85 hover:bg-mist',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="border-t border-line p-4">
              <button
                type="button"
                className="w-full rounded-md bg-river px-4 py-3 font-semibold text-white"
                onClick={() => {
                  setMenuOpen(false)
                  setSearchOpen(true)
                }}
              >
                Buscar no portal
              </button>
              <button
                type="button"
                className="mt-2 w-full rounded-md border border-line px-4 py-3 font-semibold text-navy"
                onClick={() => {
                  setMenuOpen(false)
                  void navigate('/servicos')
                }}
              >
                Serviços ao cidadão
              </button>
            </div>
          </nav>
        </div>
      ) : null}

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  )
}
