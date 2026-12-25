export const isEmail = (v) => /^[A-Za-z0-9._%+-]+@(?:[A-Za-z0-9-]+\.)+[A-Za-z]{2,}$/.test(v) && !v.includes('..') && v.length <= 254

export const passwordRules = [
  ['At least 8 characters', (p) => p.length >= 8 && p.length <= 72],
  ['One capital letter', (p) => /[A-Z]/.test(p)],
  ['One small letter', (p) => /[a-z]/.test(p)],
  ['One number', (p) => /\d/.test(p)],
  ['One symbol like @ # !', (p) => /[^A-Za-z0-9\s]/.test(p)],
  ['No spaces', (p) => p.length > 0 && !/\s/.test(p)],
]
export const isStrong = (p) => passwordRules.every(([, test]) => test(p))
