import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import routes from './routes/index.js'

const app = express()
app.set('trust proxy', 1)
app.use(helmet())
app.use(cors({ origin: process.env.CLIENT_URL }))
app.use(express.json({ limit: '200kb' }))
app.get('/', (_req, res) => res.json({ status: 'FamilyFolio API running' }))
app.use('/api', routes)

app.use((err, _req, res, _next) => {
  if (err.name === 'ValidationError') return res.status(400).json({ message: Object.values(err.errors)[0].message })
  if (err.name === 'CastError') return res.status(400).json({ message: 'A value is not valid.' })
  if (err.code === 11000) return res.status(409).json({ message: 'This already exists.' })
  const status = err.status || 500
  if (status === 500) console.error(err)
  res.status(status).json({ message: status === 500 ? 'Server error. Try again.' : err.message })
})

export default app
