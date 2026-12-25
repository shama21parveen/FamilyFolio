import 'dotenv/config'
import connectDB from './config/db.js'

for (const key of ['MONGO_URI', 'JWT_SECRET', 'CLIENT_URL']) {
  if (!process.env[key]) { console.error(`.env mein ${key} missing hai`); process.exit(1) }
}

const { default: app } = await import('./app.js')
try {
  await connectDB(process.env.MONGO_URI)
  const port = process.env.PORT || 5000
  app.listen(port, () => console.log(`API: http://localhost:${port}`))
} catch (err) {
  console.error('Database connect nahi hua:', err.message)
  process.exit(1)
}
