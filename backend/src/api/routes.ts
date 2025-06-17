import { Router } from 'express'
import eventRouter from './event/event.router'
import registrationRouter from './registration/registration.router'
import userRouter from './user/user.router'
import authRouter from './auth/auth.router'

const router = Router()

router.use('/events', eventRouter)
router.use('/registrations', registrationRouter)
router.use('/users', userRouter)
router.use(authRouter)

export default router
