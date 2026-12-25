import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Card from '../components/Card'
import Logo from '../components/Logo'
import Footer from '../components/Footer'

const guide = [
  ['Open an account or try the demo', 'The demo opens with sample data. An account starts empty and saves your own entries.'],
  ['Add family members', 'Open Family, type a name and relation, then choose Add member.'],
  ['Add investments', 'Open Investments and choose Add investment. Pick the member and type, then enter the amount invested, the value today and the date.'],
  ['Keep values up to date', 'Live market prices are not connected. Choose Edit on an entry to change its value today.'],
  ['Read the dashboard', 'Check total value, profit, XIRR and allocation. Use the member list at the top to see one person.'],
  ['Save or export', 'Save report as PDF from the dashboard, or export a CSV file from Investments.'],
]
const terms = [
  ['Invested', 'The money you put in.'],
  ['Profit or loss', 'Value today minus the money you put in.'],
  ['XIRR', 'Your yearly return when money went in on different dates.'],
  ['Allocation', 'How much of your money sits in each type.'],
]

export default function Guide() {
  return (
    <div>
      <header className="bg-navy text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <Logo />
          <Link to="/signup" className="btn-gold">Sign up</Link>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-5 py-14">
        <h1 className="text-4xl font-extrabold">How to use FamilyFolio</h1>
        <p className="mt-3 text-ink/70">A tracker for your family’s investments. You record what you own and it shows the full picture.</p>
        <ol className="mt-10 space-y-4">
          {guide.map(([title, text], i) => (
            <motion.li key={title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Card>
                <div className="flex gap-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-navy font-bold text-white">{i + 1}</span>
                  <div><h2 className="text-lg font-bold">{title}</h2><p className="mt-1 text-ink/70">{text}</p></div>
                </div>
              </Card>
            </motion.li>
          ))}
        </ol>
        <h2 className="mt-14 text-2xl font-extrabold">Words you will see</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {terms.map(([term, meaning]) => (
            <Card key={term}><h3 className="font-bold">{term}</h3><p className="mt-1 text-ink/70">{meaning}</p></Card>
          ))}
        </div>
        <Link to="/" className="btn-dark mt-10">Back to home</Link>
      </main>
      <Footer />
    </div>
  )
}
