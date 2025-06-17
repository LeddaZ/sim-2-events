import { NotFoundError } from '../../errors/not-found'
import { RegistrationModel } from './registration.model'
import { Registration } from './registration.entity'

export class RegistrationService {
  async list(): Promise<Registration[]> {
    return await RegistrationModel.find().populate('user').populate('event')
  }

  async listByUserId(userId: string): Promise<Registration[]> {
    return await RegistrationModel.find({ user: userId }).populate('user').populate('event')
  }

  async add(registration: Partial<Omit<Registration, 'id'>>): Promise<Registration> {
    const newItem = await RegistrationModel.create({
      ...registration
    })
    return (await this.getById(newItem.id))!
  }

  async remove(id: string): Promise<Registration> {
    const existing = await RegistrationModel.findOne({
      _id: id
    })
    if (!existing) {
      throw new NotFoundError()
    }

    await RegistrationModel.deleteOne({
      _id: id
    })

    return existing
  }

  async update(
    id: string,
    newCheckedInState: boolean,
    newCheckInTime: string
  ): Promise<Registration> {
    const existing = await RegistrationModel.findOne({
      _id: id
    })
    if (!existing) {
      throw new NotFoundError()
    }

    Object.assign(existing, {
      checkedIn: newCheckedInState,
      checkInTime: newCheckInTime
    })
    await existing.save()
    const updated = await this.getById(id)
    return updated!
  }

  async getById(id: string): Promise<Registration | null> {
    const item = await RegistrationModel.findOne({
      _id: id
    })

    if (!item) {
      return null
    }

    return item
  }
}

export default new RegistrationService()
