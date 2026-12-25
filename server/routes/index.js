import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import auth from '../middleware/auth.js'
import * as account from '../controllers/authController.js'
import * as members from '../controllers/memberController.js'
import * as holdings from '../controllers/holdingController.js'
import dashboard from '../controllers/dashboardController.js'

const router = Router()
const limit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, message: { message: 'Too many tries. Wait 15 minutes.' } })

router.post('/auth/signup', limit, account.signup)
router.post('/auth/login', limit, account.login)

router.use(auth) // iske neeche sab routes par token zaroori

router.route('/members').get(members.list).post(members.create)
router.route('/members/:id').put(members.update).delete(members.remove)
router.post('/holdings/bulk', holdings.bulk)
router.route('/holdings').get(holdings.list).post(holdings.create)
router.route('/holdings/:id').put(holdings.update).delete(holdings.remove)
router.get('/dashboard', dashboard)

export default router
