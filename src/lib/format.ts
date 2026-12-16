import type { InsightCategory } from './cms/types'

const dateFormat = (en: boolean) => new Intl.DateTimeFormat(en ? 'en' : 'pt-BR', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

/** Datas do CMS chegam como AAAA-MM-DD; formatar em UTC evita voltar um dia no fuso do Brasil. */
export function formatDate(iso: string, en = false): string {
  return dateFormat(en).format(new Date(iso))
}

const englishInsightCategories: Record<InsightCategory, string> = {
  'direção criativa': 'Creative direction',
  'teoria das cores': 'Colour theory',
  'fluxo de trabalho': 'Workflow',
}

export function formatInsightCategory(category: InsightCategory, en: boolean): string {
  return en ? englishInsightCategories[category] : category
}
