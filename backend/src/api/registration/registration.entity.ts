import { Types } from 'mongoose'

export class Registration {
  id: string
  user: Types.ObjectId
  event: Types.ObjectId
  checkedIn: boolean
  checkInTime: string
}
