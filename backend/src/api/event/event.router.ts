import express from 'express'
import { isAuthenticated } from '../../utils/auth/authenticated-middleware'
import { validate } from '../../utils/validation-middleware'
import { CreateEventDTO } from './event.dto'
import { add, list, remove, update } from './event.controller'

const router = express.Router()

router.use(isAuthenticated)
router.get('/', list)
router.post('/', validate(CreateEventDTO), add)
router.delete('/:id', remove)
router.patch('/:id', validate(CreateEventDTO), update)

export default router
