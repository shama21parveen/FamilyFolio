import jwt from 'jsonwebtoken'
export default function auth(req, res, next) {
  const [type, token] = (req.headers.authorization || '').split(' ')
  try {
    if (type !== 'Bearer') throw new Error()
    req.userId = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] }).id
    next()
  } catch {
    res.status(401).json({ message: 'Please log in again.' })
  }
}
