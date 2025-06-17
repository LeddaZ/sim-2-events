import { IsDateString, IsMongoId, IsOptional, IsString } from 'class-validator'

export class CreateRegistrationDTO {
  @IsMongoId()
  user: string

  @IsMongoId()
  event: string

  @IsDateString()
  @IsOptional()
  checkInTime: string
}
