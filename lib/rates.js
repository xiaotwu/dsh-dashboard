// Exchange rates for showing balances in another currency. Fetched from a keyless public endpoint (no user data
// is sent), cached for 12 hours, and backed by a built-in table so the page still converts when offline.
import { readFile, writeFile, mkdir, rename } from 'node:fs/promises'
import { dirname } from 'node:path'

export const CURRENCIES = ['CNY', 'USD', 'EUR', 'GBP', 'JPY', 'HKD', 'TWD', 'SGD', 'KRW', 'AUD', 'CAD', 'CHF', 'INR', 'RUB']

/** Approximate units per 1 USD, used only when no live or cached rates are available. */
export const BUILTIN = {
  updatedAt: Date.UTC(2026, 10, 1),
  rates: { USD: 1, CNY: 7.1, EUR: 0.86, GBP: 0.76, JPY: 152, HKD: 7.78, TWD: 30.5, SGD: 1.3, KRW: 1400, AUD: 1.53, CAD: 1.39, CHF: 0.8, INR: 88, RUB: 80 },
}

const TTL = 12 * 3600_000

export class RateSource {
  /** @param {{ file: string, url?: string, fetch?: typeof fetch, log?: any }} opts */
  constructor({ file, url = 'https://open.er-api.com/v6/latest/USD', fetch: f = globalThis.fetch, log = console }) {
    this.file = file; this.url = url; this.fetch = f; this.log = log
    this.value = null; this.pending = null; this.failedAt = 0
  }

  async read() {
    if (this.value) return this.value
    try { this.value = JSON.parse(await readFile(this.file, 'utf8')) } catch { /* none yet */ }
    return this.value
  }

  /** { base: 'USD', rates, updatedAt, source: 'live' | 'cached' | 'builtin' } */
  async get() {
    const cached = await this.read()
    if (cached?.rates && Date.now() - cached.fetchedAt < TTL) return { ...pick(cached), source: 'cached' }
    // After a failed fetch, wait 10 minutes before trying the network again (offline, endpoint down).
    const fresh = Date.now() - this.failedAt < 10 * 60_000 ? null
      : await (this.pending ??= this.refresh().finally(() => { this.pending = null }))
    if (fresh) return { ...pick(fresh), source: 'live' }
    if (cached?.rates) return { ...pick(cached), source: 'cached' }
    return { base: 'USD', rates: BUILTIN.rates, updatedAt: BUILTIN.updatedAt, source: 'builtin' }
  }

  async refresh() {
    try {
      const res = await this.fetch(this.url, { signal: AbortSignal.timeout(8000), headers: { accept: 'application/json' } })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const body = await res.json()
      const rates = {}
      for (const c of CURRENCIES) if (Number.isFinite(body?.rates?.[c]) && body.rates[c] > 0) rates[c] = body.rates[c]
      if (!rates.USD || Object.keys(rates).length < 4) throw new Error('unexpected rates response')
      const value = { base: 'USD', rates, updatedAt: (body.time_last_update_unix ?? 0) * 1000 || Date.now(), fetchedAt: Date.now() }
      await mkdir(dirname(this.file), { recursive: true })
      const tmp = `${this.file}.${process.pid}.tmp`
      await writeFile(tmp, JSON.stringify(value))
      await rename(tmp, this.file)
      this.value = value
      return value
    } catch (error) {
      this.log.debug?.('dashboard: exchange rates unavailable', error?.message ?? error)
      this.failedAt = Date.now()
      return null
    }
  }
}
const pick = v => ({ base: v.base ?? 'USD', rates: v.rates, updatedAt: v.updatedAt })

/** Convert `amount` of `from` into `to` with USD-based rates; null when either rate is unknown. */
export function convert(amount, from, to, rates) {
  if (from === to) return amount
  const a = rates?.[from], b = rates?.[to]
  return a > 0 && b > 0 ? amount / a * b : null
}
