import mongoose from 'mongoose'
import { options } from './base.js'

const isDate = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v))

const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  memberId: { type: mongoose.Schema.Types.ObjectId, ref: 'Member', required: true },
  type: { type: String, required: true, enum: ['mf', 'stock', 'fd', 'gold', 'bond'] },
  name: { type: String, required: true, trim: true, maxlength: 100 },
  invested: { type: Number, required: true, min: 1 },
  current: { type: Number, required: true, min: 0 },
  date: { type: String, required: true, validate: [(v) => isDate(v) && Date.parse(v) <= Date.now(), 'Investment date is not valid.'] },
  maturity: { type: String, default: '', validate: [(v) => v === '' || isDate(v), 'Maturity date is not valid.'] },
}, options)
export default mongoose.model('Holding', schema)
