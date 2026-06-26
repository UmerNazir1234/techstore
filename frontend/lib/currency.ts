const CURRENCY_SYMBOLS: Record<string, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  INR: '₹',
  PKR: '₨',
  AUD: 'A$',
}

export function getCurrencyPrefix(currency?: string): string {
  const code = currency?.trim() || ''
  if (!code) return ''
  return CURRENCY_SYMBOLS[code] ?? `${code} `
}

export function formatMoney(amount: number, currency?: string): string {
  return `${getCurrencyPrefix(currency)}${amount.toFixed(2)}`
}
