import { useEffect, useState } from 'react'

/**
 * Simula latência de rede para demonstrar estados de carregamento.
 * Remover quando a camada de serviço passar a usar fetch real.
 */
export function useSimulatedQuery<T>(factory: () => T, delay = 280): {
  data: T | null
  loading: boolean
} {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    setLoading(true)
    const timer = window.setTimeout(() => {
      if (!active) return
      setData(factory())
      setLoading(false)
    }, delay)
    return () => {
      active = false
      window.clearTimeout(timer)
    }
  }, [delay, factory])

  return { data, loading }
}
