import mongoose from 'mongoose'
import { Registration } from './registration.entity'

const registrationSchema = new mongoose.Schema<Registration>({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  checkedIn: { type: Boolean, default: false },
  checkInTime: String
})

registrationSchema.set('toJSON', {
  virtuals: true,
  transform: (_, ret) => {
    delete ret._id
    delete ret.__v
    return ret
  }
})

export const RegistrationModel = mongoose.model<Registration>('Registration', registrationSchema)
