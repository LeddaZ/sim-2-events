import { NextFunction, Request, Response } from 'express'
import { TypedRequest } from '../../utils/typed-request.interface'
import registrationService from './registration.service'
import { CreateRegistrationDTO } from './registration.dto'
import { Registration } from './registration.entity'
import { Types } from 'mongoose'

export const list = async (_: Request, res: Response, next: NextFunction) => {
  try {
    const results = await registrationService.list()
    res.json(results)
  } catch (err) {
    next(err)
  }
}

export const listByUserId = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { user } = req.body
    const results = await registrationService.listByUserId(user)
    res.json(results)
  } catch (err) {
    next(err)
  }
}

export const add = async (
  req: TypedRequest<CreateRegistrationDTO>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { user, event } = req.body
    const newItem: Partial<Omit<Registration, 'id'>> = {
      user: new Types.ObjectId(user),
      event: new Types.ObjectId(event),
      checkedIn: false,
      checkInTime: ''
    }

    const saved = await registrationService.add(newItem)
    res.status(201).json(saved)
  } catch (err) {
    next(err)
  }
}

export const remove = async (
  req: TypedRequest<CreateRegistrationDTO>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params
    const saved = await registrationService.remove(id)
    res.status(201).json(saved)
  } catch (err) {
    next(err)
  }
}

export const update = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = req.user
    if (!user || user.role !== 'admin') {
      res.status(403).json({ message: "You don't have permission to perform this action." })
    }
    const { id } = req.params
    const { newCheckedInState, newCheckInTime } = req.body
    const updated = await registrationService.update(id, newCheckedInState, newCheckInTime)
    res.json(updated)
  } catch (err) {
    next(err)
  }
}
