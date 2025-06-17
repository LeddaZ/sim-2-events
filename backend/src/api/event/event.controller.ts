import { NextFunction, Request, Response } from 'express'
import { TypedRequest } from '../../utils/typed-request.interface'
import { UserModel } from '../user/user.model'
import { CreateEventDTO } from './event.dto'
import { Event } from './event.entity'
import eventService from './event.service'

export const list = async (_: Request, res: Response, next: NextFunction) => {
  try {
    const results = await eventService.list()
    res.json(results)
  } catch (err) {
    next(err)
  }
}

export const add = async (req: TypedRequest<CreateEventDTO>, res: Response, next: NextFunction) => {
  try {
    const { title, date, description } = req.body
    const newItem: Partial<Omit<Event, 'id'>> = {
      title: title,
      date: date,
      description: description
    }

    const saved = await eventService.add(newItem)
    res.status(201).json(saved)
  } catch (err) {
    next(err)
  }
}

export const remove = async (
  req: TypedRequest<CreateEventDTO>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params
    const saved = await eventService.remove(id)
    res.status(201).json(saved)
  } catch (err) {
    next(err)
  }
}

export const update = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params
    const { newName, newDate, newDescription } = req.body
    const updated = await eventService.update(id, newName, newDate, newDescription)
    res.json(updated)
  } catch (err) {
    next(err)
  }
}
