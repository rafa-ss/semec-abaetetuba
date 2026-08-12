import { Link } from 'react-router-dom'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'secondary' | 'ghost' | 'gold' | 'outline'
type Size = 'sm' | 'md' | 'lg'

const styles: Record<Variant, string> = {
  primary:
    'bg-river text-white hover:bg-navy focus-visible:outline-miriti shadow-[0_1px_0_rgba(255,255,255,0.12)_inset]',
  secondary: 'bg-white text-navy border border-line hover:border-river hover:text-river',
  ghost: 'bg-transparent text-white/95 hover:bg-white/10 border border-white/30',
  gold: 'bg-miriti text-navy-deep hover:bg-[#d4b56a] font-semibold',
  outline: 'bg-transparent text-navy border border-navy/20 hover:border-navy hover:bg-white',
}

const sizes: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2.5 text-[0.95rem]',
  lg: 'px-5 py-3 text-base',
}

function buttonClass(variant: Variant, size: Size, className?: string) {
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-colors duration-150 disabled:opacity-50 disabled:pointer-events-none min-h-11',
    styles[variant],
    sizes[size],
    className,
  )
}

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  children: ReactNode
  variant?: Variant
  size?: Size
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={buttonClass(variant, size, className)} {...props}>
      {children}
    </button>
  )
}

interface ButtonLinkProps {
  to: string
  children: ReactNode
  variant?: Variant
  size?: Size
  className?: string
}

export function ButtonLink({
  to,
  children,
  variant = 'primary',
  size = 'md',
  className,
}: ButtonLinkProps) {
  const external = to.startsWith('http') || to.startsWith('mailto:') || to.startsWith('tel:')
  const cls = buttonClass(variant, size, className)
  if (external) {
    return (
      <a href={to} className={cls}>
        {children}
      </a>
    )
  }
  return (
    <Link to={to} className={cls}>
      {children}
    </Link>
  )
}
