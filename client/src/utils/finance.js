export const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN')

export function xirr(holdings, today = new Date()) {
  if (!holdings.length) return null
  const flows = holdings.map((h) => ({ amt: -h.invested, t: new Date(h.date) }))
  flows.push({ amt: holdings.reduce((s, h) => s + h.current, 0), t: today })
  const start = Math.min(...flows.map((f) => f.t))
  if (today - start < 30 * 864e5) return null
  const npv = (r) => flows.reduce((s, f) => s + f.amt / Math.pow(1 + r, (f.t - start) / 31536e6), 0)
  let lo = -0.99, hi = 10
  if (npv(lo) * npv(hi) > 0) return null
  for (let i = 0; i < 100; i++) {
    const mid = (lo + hi) / 2
    if (npv(lo) * npv(mid) <= 0) hi = mid
    else lo = mid
  }
  return ((lo + hi) / 2) * 100
}

export function summary(holdings) {
  const invested = holdings.reduce((s, h) => s + h.invested, 0)
  const current = holdings.reduce((s, h) => s + h.current, 0)
  const profit = current - invested
  return { invested, current, profit, pct: invested ? (profit / invested) * 100 : 0, xirr: xirr(holdings) }
}
