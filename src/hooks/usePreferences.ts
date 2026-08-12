import { useEffect, useState } from 'react'

type FontScale = 'sm' | 'md' | 'lg'

const FONT_KEY = 'semec-font-scale'
const CONTRAST_KEY = 'semec-contrast'

export function usePreferences() {
  const [fontScale, setFontScale] = useState<FontScale>('md')
  const [highContrast, setHighContrast] = useState(false)

  useEffect(() => {
    const storedFont = window.localStorage.getItem(FONT_KEY) as FontScale | null
    const storedContrast = window.localStorage.getItem(CONTRAST_KEY)
    if (storedFont) setFontScale(storedFont)
    if (storedContrast === 'on') setHighContrast(true)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.font = fontScale
    document.documentElement.dataset.contrast = highContrast ? 'high' : 'normal'
    window.localStorage.setItem(FONT_KEY, fontScale)
    window.localStorage.setItem(CONTRAST_KEY, highContrast ? 'on' : 'off')
  }, [fontScale, highContrast])

  return {
    fontScale,
    highContrast,
    setFontScale,
    toggleContrast: () => setHighContrast((value) => !value),
  }
}
