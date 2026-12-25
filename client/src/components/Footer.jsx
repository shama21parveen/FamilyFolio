import Logo from './Logo'
export default function Footer() {
  return (
    <footer className="bg-deep text-mist">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-end md:justify-between">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-3 text-mist/70">A portfolio project with demo data. Not financial advice.</p>
        </div>
        <div className="md:text-right">
          <p className="font-display text-2xl">Designed and built by <span className="text-gold">Shama Parveen</span></p>
          <div className="mt-3 flex flex-wrap gap-5 md:justify-end">
            <a className="hover:text-gold" href="https://github.com/shama21parveen" target="_blank" rel="noreferrer">GitHub</a>
            <a className="hover:text-gold" href="https://linkedin.com/in/shama-parveen-956258229" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="hover:text-gold" href="mailto:shama21parveen@gmail.com">Email</a>
          </div>
          <p className="mt-3 text-sm text-mist/60">© {new Date().getFullYear()} Shama Parveen</p>
        </div>
      </div>
    </footer>
  )
}
