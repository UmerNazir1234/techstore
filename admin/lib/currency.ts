const CURRENCY_SYMBOLS: Record<string, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  INR: '₹',
  PKR: '₨',
  AUD: 'A$',
}

/** Prefix from admin-selected currency only — no hardcoded $ fallback */
export function getCurrencyPrefix(currency?: string): string {
  const code = currency?.trim() || ''
  if (!code) return ''
  return CURRENCY_SYMBOLS[code] ?? `${code} `
}

export function formatMoney(amount: number, currency?: string): string {
  return `${getCurrencyPrefix(currency)}${amount.toFixed(2)}`
}

/** Tax/service rates stored as decimal (0.1 = 10%) */
export function normalizeRate(rate: number | undefined | null): number {
  if (rate == null || rate <= 0) return 0
  return rate
}
