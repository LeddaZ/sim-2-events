import { IsDateString, IsMongoId, IsString } from 'class-validator'

export class CreateRegistrationDTO {
  @IsMongoId()
  user: string

  @IsMongoId()
  event: string

  @IsDateString()
  checkInTime: string
}
