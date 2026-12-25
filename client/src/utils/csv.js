import { TYPES } from '../api/store'

const HEAD = ['member', 'type', 'name', 'invested', 'current', 'date', 'maturity']

export function toCSV(holdings, members) {
  const cell = (v) => {
    let s = String(v ?? '')
    if (/^[=+\-@]/.test(s)) s = "'" + s // Excel formula injection se bachav
    return `"${s.replace(/"/g, '""')}"`
  }
  const rows = holdings.map((h) => [members.find((m) => m.id === h.memberId)?.name, h.type, h.name, h.invested, h.current, h.date, h.maturity])
  return [HEAD, ...rows].map((r) => r.map(cell).join(',')).join('\n')
}

const split = (line) => {
  const out = ['']
  let quoted = false
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]
    if (ch === '"') { if (quoted && line[i + 1] === '"') { out[out.length - 1] += '"'; i++ } else quoted = !quoted }
    else if (ch === ',' && !quoted) out.push('')
    else out[out.length - 1] += ch
  }
  return out.map((s) => s.trim())
}

export function fromCSV(text, members) {
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/).filter((l) => l.trim())
  const head = split(lines[0] || '').map((s) => s.toLowerCase())
  const items = []
  let skipped = 0
  lines.slice(1).forEach((line) => {
    const cells = split(line)
    const r = Object.fromEntries(head.map((k, i) => [k, cells[i] || '']))
    const member = members.find((m) => m.name.toLowerCase() === (r.member || '').toLowerCase())
    const date = new Date(r.date)
    const ok = member && Object.hasOwn(TYPES, r.type) && r.name && +r.invested > 0 && r.current !== '' && +r.current >= 0 && /^\d{4}-\d{2}-\d{2}$/.test(r.date) && date <= new Date()
    if (!ok) return skipped++
    items.push({ memberId: member.id, type: r.type, name: r.name, invested: +r.invested, current: +r.current, date: r.date, maturity: /^\d{4}-\d{2}-\d{2}$/.test(r.maturity) ? r.maturity : '' })
  })
  return { items, skipped }
}

export function download(name, text) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/csv' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: name })
  a.click()
  URL.revokeObjectURL(url)
}
