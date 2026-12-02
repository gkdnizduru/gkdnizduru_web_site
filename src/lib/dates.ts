import type { Lang } from '../i18n/LanguageContext'

const MONTHS: Record<Lang, string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  tr: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'],
}

/** "2025-07" -> "Jul 2025" */
export function fmtMonth(ym: string, lang: Lang) {
  const [y, m] = ym.split('-').map(Number)
  return `${MONTHS[lang][m - 1]} ${y}`
}

/** month index since year 0, used for timeline geometry */
export function monthIndex(ym: string) {
  const [y, m] = ym.split('-').map(Number)
  return y * 12 + (m - 1)
}

/** current month as YYYY-MM */
export function thisMonth() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

/** inclusive duration in months */
export function durationMonths(start: string, end: string | null) {
  return monthIndex(end ?? thisMonth()) - monthIndex(start) + 1
}
