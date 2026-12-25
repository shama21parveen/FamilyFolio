import Holding from '../models/Holding.js'
import Member from '../models/Member.js'
import { fail } from '../utils/errors.js'

const FIELDS = ['memberId', 'type', 'name', 'invested', 'current', 'date', 'maturity']
const pick = (body = {}) => Object.fromEntries(FIELDS.map((k) => [k, body[k]]))

// memberId isi user ka hona chahiye
async function checkMember(userId, memberId) {
  if (typeof memberId !== 'string' || !(await Member.exists({ _id: memberId, userId }))) throw fail(400, 'Choose a family member.')
}

export const list = async (req, res) => res.json(await Holding.find({ userId: req.userId }))

export async function create(req, res) {
  const data = pick(req.body)
  await checkMember(req.userId, data.memberId)
  res.status(201).json(await Holding.create({ ...data, userId: req.userId }))
}

export async function bulk(req, res) {
  const items = req.body?.items
  if (!Array.isArray(items) || items.length > 500) throw fail(400, 'Send up to 500 rows.')
  const docs = items.map((i) => ({ ...pick(i), userId: req.userId }))
  for (const d of docs) await checkMember(req.userId, d.memberId)
  await Promise.all(docs.map((d) => new Holding(d).validate()))
  res.status(201).json(await Holding.insertMany(docs))
}

export async function update(req, res) {
  const data = pick(req.body)
  await checkMember(req.userId, data.memberId)
  const item = await Holding.findOne({ _id: req.params.id, userId: req.userId })
  if (!item) throw fail(404, 'Investment not found.')
  item.set(data)
  res.json(await item.save())
}

export async function remove(req, res) {
  const item = await Holding.findOneAndDelete({ _id: req.params.id, userId: req.userId })
  if (!item) throw fail(404, 'Investment not found.')
  res.status(204).end()
}
