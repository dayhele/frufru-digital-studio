const dateFormat = (en: boolean) => new Intl.DateTimeFormat(en ? 'en' : 'pt-BR', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

/** Datas do CMS chegam como AAAA-MM-DD; formatar em UTC evita voltar um dia no fuso do Brasil. */
export function formatDate(iso: string, en = false): string {
  return dateFormat(en).format(new Date(iso))
}
