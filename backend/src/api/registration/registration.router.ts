import express from 'express'
import { isAuthenticated } from '../../utils/auth/authenticated-middleware'
import { validate } from '../../utils/validation-middleware'
import { add, list, listByUserId, remove, update } from './registration.controller'
import { CreateRegistrationDTO } from './registration.dto'

const router = express.Router()

router.use(isAuthenticated)
router.get('/', list)
router.get('/:id', listByUserId)
router.post('/', validate(CreateRegistrationDTO), add)
router.delete('/:id', remove)
router.patch('/:id', validate(CreateRegistrationDTO), update)

export default router
