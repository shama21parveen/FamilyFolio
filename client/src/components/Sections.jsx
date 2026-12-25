import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'framer-motion'
import Bento from './Bento'

const steps = [
  ['Add your family', 'Create a profile for each member whose money you track.'],
  ['Record investments', 'Enter them one by one or import a CSV file.'],
  ['Review the picture', 'See total value, profit, XIRR and a printable report.'],
]

// Scroll karne par timeline ki line bharti hai
function Timeline() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 55%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })
  return (
    <ol ref={ref} className="relative mt-12 space-y-14 pl-12">
      <span aria-hidden="true" className="absolute bottom-0 left-3 top-0 w-0.5 bg-white/15" />
      <motion.span aria-hidden="true" className="absolute bottom-0 left-3 top-0 w-0.5 origin-top bg-gold" style={{ scaleY: fill }} />
      {steps.map(([title, text], i) => (
        <motion.li key={title} className="relative" initial={{ opacity: 0.25, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ amount: 0.8, once: true }}>
          <span className="absolute -left-12 grid h-7 w-7 place-items-center rounded-full bg-gold text-sm font-extrabold text-deep">{i + 1}</span>
          <h3 className="text-2xl font-extrabold">{title}</h3>
          <p className="mt-2 text-white/70">{text}</p>
        </motion.li>
      ))}
    </ol>
  )
}

export default function Sections() {
  return (
    <>
      <section className="bg-mist py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-4xl font-extrabold md:text-5xl">What is FamilyFolio?</h2>
          <p className="mt-4 max-w-2xl text-lg text-ink/70">A family usually has money in many places. FamilyFolio brings it into one dashboard, so you know what you own, who owns it and how it is growing. It does not buy, sell or move money.</p>
          <Bento />
        </div>
      </section>

      <section className="overflow-hidden bg-deep py-24 text-white">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="text-4xl font-extrabold md:text-5xl">How it works</h2>
          <Timeline />
          <Link to="/guide" className="btn-gold mt-12">Read the full guide</Link>
        </div>
      </section>
    </>
  )
}
