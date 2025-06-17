import { UserRole } from '../../utils/enums'

export interface User {
  id?: string
  firstName: string
  lastName: string
  fullName?: string
  role: UserRole
}
