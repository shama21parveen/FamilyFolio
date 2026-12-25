import mongoose from 'mongoose'
import { options } from './base.js'
const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 60 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, match: [/^\S+@\S+\.\S+$/, 'Enter a valid email.'] },
  password: { type: String, required: true },
}, options)
export default mongoose.model('User', schema)
