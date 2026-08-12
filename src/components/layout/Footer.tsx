import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Logo } from '@/components/brand/Logo'
import { site } from '@/data/site'

const institutional = [
  { label: 'Sobre a SEMEC', href: '/institucional' },
  { label: 'Rede municipal', href: '/rede-municipal' },
  { label: 'Notícias', href: '/noticias' },
  { label: 'Contato', href: '/contato' },
]

const citizen = [
  { label: 'Matrícula', href: '/servicos/matricula' },
  { label: 'Calendário escolar', href: '/servicos/calendario-escolar' },
  { label: 'Documentos', href: '/documentos' },
  { label: 'Ouvidoria', href: '/servicos/ouvidoria' },
]

const transparency = [
  { label: 'Portal da transparência', href: '/transparencia' },
  { label: 'Licitações e contratos', href: '/transparencia' },
  { label: 'Prestação de contas', href: '/transparencia' },
]

export function Footer() {
  return (
    <footer className="mt-auto bg-navy-deep text-white">
      <svg className="wave-divider text-paper" viewBox="0 0 1440 42" preserveAspectRatio="none" aria-hidden>
        <path
          fill="currentColor"
          d="M0,22 C180,42 360,0 540,14 C720,28 900,44 1080,24 C1260,4 1350,8 1440,18 L1440,0 L0,0 Z"
        />
      </svg>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2 md:px-6 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">{site.description}</p>
          <ul className="mt-5 space-y-2 text-sm text-white/75">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-miriti" aria-hidden />
              {site.address}
            </li>
            <li className="flex gap-2">
              <Phone className="mt-0.5 size-4 shrink-0 text-miriti" aria-hidden />
              {site.phone}
            </li>
            <li className="flex gap-2">
              <Mail className="mt-0.5 size-4 shrink-0 text-miriti" aria-hidden />
              {site.email}
            </li>
          </ul>
        </div>

        <FooterColumn title="Institucional" items={institutional} />
        <FooterColumn title="Serviços" items={citizen} />
        <div>
          <FooterColumn title="Transparência" items={transparency} />
          <p className="mt-6 text-xs font-bold tracking-[0.14em] text-white/50 uppercase">Redes sociais</p>
          <div className="mt-3 flex gap-2">
            <SocialLink href={site.social.instagram} label="Instagram (link a ser inserido)">
              <SocialGlyph name="instagram" />
            </SocialLink>
            <SocialLink href={site.social.facebook} label="Facebook (link a ser inserido)">
              <SocialGlyph name="facebook" />
            </SocialLink>
            <SocialLink href={site.social.youtube} label="YouTube (link a ser inserido)">
              <SocialGlyph name="youtube" />
            </SocialLink>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-white/55 md:flex-row md:items-center md:justify-between md:px-6">
          <p>
            © {new Date().getFullYear()} {site.fullName}. Protótipo de frontend — conteúdo demonstrativo.
          </p>
          <p>CNPJ {site.cnpj}</p>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, items }: { title: string; items: Array<{ label: string; href: string }> }) {
  return (
    <div>
      <p className="text-xs font-bold tracking-[0.14em] text-miriti uppercase">{title}</p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item.label}>
            <Link to={item.href} className="text-sm text-white/80 hover:text-white hover:underline">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function SocialGlyph({ name }: { name: 'instagram' | 'facebook' | 'youtube' }) {
  if (name === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" className="size-4" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    )
  }
  if (name === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" className="size-4" aria-hidden fill="currentColor">
        <path d="M14.5 8.5V6.8c0-.7.5-1.3 1.2-1.3H17V3h-2.1C12.4 3 11 4.5 11 6.6v1.9H9v2.7h2V21h3.5v-9.8h2.4l.4-2.7h-2.8z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden fill="currentColor">
      <path d="M22 12.2s0-3.2-.4-4.6c-.2-.8-.9-1.5-1.7-1.7C18.4 5.5 12 5.5 12 5.5s-6.4 0-7.9.4c-.8.2-1.5.9-1.7 1.7C2 9 2 12.2 2 12.2s0 3.2.4 4.6c.2.8.9 1.5 1.7 1.7 1.5.4 7.9.4 7.9.4s6.4 0 7.9-.4c.8-.2 1.5-.9 1.7-1.7.4-1.4.4-4.6.4-4.6zM10 15.5v-6.6l5.2 3.3-5.2 3.3z" />
    </svg>
  )
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: ReactNode
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="inline-flex size-10 items-center justify-center rounded-md border border-white/15 text-white hover:border-miriti hover:text-miriti"
    >
      {children}
    </a>
  )
}
