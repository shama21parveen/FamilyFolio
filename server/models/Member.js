import mongoose from 'mongoose'
import { options } from './base.js'
const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  name: { type: String, required: true, trim: true, maxlength: 60 },
  relation: { type: String, required: true, trim: true, maxlength: 40 },
}, options)
export default mongoose.model('Member', schema)
