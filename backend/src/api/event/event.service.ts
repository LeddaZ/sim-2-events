import { NotFoundError } from '../../errors/not-found'
import { Event } from './event.entity'
import { EventModel } from './event.model'

export class EventService {
  async list(): Promise<Event[]> {
    return await EventModel.find().sort({ dueDate: 1 })
  }

  async add(event: Partial<Omit<Event, 'id'>>): Promise<Event> {
    const newItem = await EventModel.create({
      ...event
    })
    return (await this.getById(newItem.id))!
  }

  async remove(id: string): Promise<Event> {
    const existing = await EventModel.findOne({
      _id: id
    })
    if (!existing) {
      throw new NotFoundError()
    }

    await EventModel.deleteOne({
      _id: id
    })

    return existing
  }

  async update(
    id: string,
    newName: string,
    newDate: string,
    newDescription: string
  ): Promise<Event> {
    const existing = await EventModel.findOne({
      _id: id
    })
    if (!existing) {
      throw new NotFoundError()
    }

    Object.assign(existing, {
      title: newName,
      date: newDate,
      description: newDescription
    })
    await existing.save()
    const updated = await this.getById(id)
    return updated!
  }

  async getById(id: string): Promise<Event | null> {
    const item = await EventModel.findOne({
      _id: id
    })

    if (!item) {
      return null
    }

    return item
  }
}

export default new EventService()
