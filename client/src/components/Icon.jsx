const PATHS = {
  chart: 'M4 19V5M4 19h16M7 15l4-4 3 3 5-6',
  share: 'M7 4v16M5 8h4v7H5zM17 3v18M15 6h4v9h-4z',
  bank: 'M3 9l9-5 9 5M5 10v7M10 10v7M14 10v7M19 10v7M3 20h18',
  gold: 'M8 9h8l2 6H6zM3 16h8l1 4H2zM13 16h8l1 4H12z',
  bond: 'M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7',
  family: 'M9 11a3 3 0 100-6 3 3 0 000 6zM3 20a6 6 0 0112 0M16 11a3 3 0 000-6M18 20a6 6 0 00-3-5',
}
export default function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  )
}
