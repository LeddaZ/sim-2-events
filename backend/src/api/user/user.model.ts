import mongoose from 'mongoose'
import { User as iUser } from './user.entity'
import { UserRole } from '../../utils/enums'

export const userSchema = new mongoose.Schema<iUser>({
  firstName: String,
  lastName: String,
  role: { type: String, enum: Object.values(UserRole), default: UserRole.USER, required: true }
})

userSchema.virtual('fullName').get(function () {
  return `${this.firstName} ${this.lastName}`
})

userSchema.set('toJSON', {
  virtuals: true,
  transform: (_, ret) => {
    delete ret._id
    delete ret.__v
    return ret
  }
})

userSchema.set('toObject', {
  virtuals: true,
  transform: (_, ret) => {
    delete ret._id
    delete ret.__v
    return ret
  }
})

export const UserModel = mongoose.model<iUser>('User', userSchema)
