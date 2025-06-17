import mongoose from 'mongoose'
import { Event } from './event.entity'

const eventSchema = new mongoose.Schema<Event>({
  title: String,
  date: String,
  description: String
})

eventSchema.set('toJSON', {
  virtuals: true,
  transform: (_, ret) => {
    delete ret._id
    delete ret.__v
    return ret
  }
})

export const EventModel = mongoose.model<Event>('Event', eventSchema)
