import Member from '../models/Member.js'
import Holding from '../models/Holding.js'
import { fail } from '../utils/errors.js'

const pick = ({ name, relation } = {}) => ({ name, relation })

export const list = async (req, res) => res.json(await Member.find({ userId: req.userId }).sort('createdAt'))

export const create = async (req, res) => res.status(201).json(await Member.create({ ...pick(req.body), userId: req.userId }))

export async function update(req, res) {
  const member = await Member.findOneAndUpdate({ _id: req.params.id, userId: req.userId }, pick(req.body), { returnDocument: 'after', runValidators: true })
  if (!member) throw fail(404, 'Member not found.')
  res.json(member)
}

export async function remove(req, res) {
  const member = await Member.findOneAndDelete({ _id: req.params.id, userId: req.userId })
  if (!member) throw fail(404, 'Member not found.')
  await Holding.deleteMany({ memberId: member._id, userId: req.userId })
  res.status(204).end()
}
