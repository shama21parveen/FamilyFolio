import Holding from '../models/Holding.js'
import { summary } from '../utils/finance.js'
import { fail } from '../utils/errors.js'

export default async function dashboard(req, res) {
  const { memberId } = req.query
  if (memberId !== undefined && !/^[a-f\d]{24}$/i.test(memberId)) throw fail(400, 'Member id is not valid.')
  const holdings = await Holding.find({ userId: req.userId, ...(memberId && { memberId }) })
  const allocation = {}
  holdings.forEach((h) => { allocation[h.type] = (allocation[h.type] || 0) + h.current })
  res.json({ ...summary(holdings), allocation })
}
