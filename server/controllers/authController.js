import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { fail } from '../utils/errors.js'

// frontend ke rules server par bhi, kyunki frontend check ko bypass kiya ja sakta hai
const isEmail = (v) => /^[A-Za-z0-9._%+-]+@(?:[A-Za-z0-9-]+\.)+[A-Za-z]{2,}$/.test(v) && !v.includes('..') && v.length <= 254
const isStrong = (p) => p.length >= 8 && p.length <= 72 && !/\s/.test(p) && [/[A-Z]/, /[a-z]/, /\d/, /[^A-Za-z0-9]/].every((r) => r.test(p))

const session = (user) => ({
  token: jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' }),
  user: { name: user.name, email: user.email },
})

export async function signup(req, res) {
  const { name, email, password } = req.body || {}
  if (![name, email, password].every((v) => typeof v === 'string')) throw fail(400, 'Fill all fields.')
  if (name.trim().length < 2) throw fail(400, 'Enter your name, at least 2 letters.')
  if (!isEmail(email.trim())) throw fail(400, 'Enter a valid email.')
  if (!isStrong(password)) throw fail(400, 'Password needs 8+ characters with a capital, a small letter, a number and a symbol.')
  if (await User.exists({ email: email.trim().toLowerCase() })) throw fail(409, 'This email already has an account. Log in instead.')
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) })
  res.status(201).json(session(user))
}

export async function login(req, res) {
  const { email, password } = req.body || {}
  if (typeof email !== 'string' || typeof password !== 'string') throw fail(400, 'Fill all fields.')
  const user = await User.findOne({ email: email.trim().toLowerCase() })
  if (!user || !(await bcrypt.compare(password, user.password))) throw fail(401, 'Email or password is wrong.')
  res.json(session(user))
}
