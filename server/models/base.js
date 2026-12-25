// _id ko id banata hai aur password jaisi cheezein response se hataata hai
export const options = {
  timestamps: true,
  toJSON: {
    transform: (_doc, ret) => {
      ret.id = String(ret._id)
      delete ret._id; delete ret.__v; delete ret.password
      return ret
    },
  },
}
