const dateFormatter = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: 'long',
  year: 'numeric',
  timeZone: 'America/Belem',
})

const shortDateFormatter = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'America/Belem',
})

export function formatDate(iso: string): string {
  return dateFormatter.format(new Date(`${iso}T12:00:00-03:00`))
}

export function formatShortDate(iso: string): string {
  return shortDateFormatter.format(new Date(`${iso}T12:00:00-03:00`))
}

export function splitDate(iso: string): { day: string; month: string } {
  const date = new Date(`${iso}T12:00:00-03:00`)
  return {
    day: String(date.getDate()).padStart(2, '0'),
    month: date.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', ''),
  }
}

export function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim()
}
