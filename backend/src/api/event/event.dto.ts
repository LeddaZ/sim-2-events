import { IsDateString, IsString } from 'class-validator'

export class CreateEventDTO {
  @IsString()
  title: string

  @IsDateString()
  date: string

  @IsString()
  description: string
}
