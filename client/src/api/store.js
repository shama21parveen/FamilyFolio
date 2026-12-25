// Sirf demo mode ka data. Asli account ka data backend mein rehta hai.
const KEY = 'familyfolio-v1'

export const TYPES = {
  mf: { label: 'Mutual fund', color: '#0B1F33' },
  stock: { label: 'Shares', color: '#2F6690' },
  fd: { label: 'Fixed deposit', color: '#C9A45C' },
  gold: { label: 'Gold', color: '#8A6D2F' },
  bond: { label: 'Bond', color: '#7C93AA' },
}

const h = (id, memberId, type, name, invested, current, date, maturity = '') =>
  ({ id, memberId, type, name, invested, current, date, maturity })

export const seed = {
  members: [
    { id: 'm1', name: 'Papa', relation: 'Father' },
    { id: 'm2', name: 'Mummy', relation: 'Mother' },
    { id: 'm3', name: 'Me', relation: 'Self' },
  ],
  holdings: [
    h('h1', 'm1', 'mf', 'Sample Flexi Cap Fund', 250000, 312000, '2024-04-10'),
    h('h2', 'm1', 'fd', 'Sample Bank FD', 200000, 228000, '2025-01-15', '2027-01-15'),
    h('h3', 'm2', 'gold', 'Gold coins', 120000, 171000, '2024-02-20'),
    h('h4', 'm2', 'bond', 'Sample Govt Bond', 100000, 111000, '2025-06-01'),
    h('h5', 'm3', 'stock', 'Demo Industries', 80000, 94500, '2025-09-12'),
    h('h6', 'm3', 'mf', 'Sample Index Fund', 60000, 66800, '2025-11-05'),
  ],
}

export function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || seed } catch { return seed }
}
export function save(data) {
  try { localStorage.setItem(KEY, JSON.stringify(data)) } catch { /* storage band ho toh memory mein chalega */ }
}
