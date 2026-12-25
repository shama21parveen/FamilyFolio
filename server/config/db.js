import dns from 'node:dns'
import mongoose from 'mongoose'

// Atlas ke SRV address ke liye Google aur Cloudflare DNS
dns.setServers(['8.8.8.8', '1.1.1.1'])

export default async function connectDB(uri) {
  await mongoose.connect(uri)
  console.log('MongoDB connected')
}
