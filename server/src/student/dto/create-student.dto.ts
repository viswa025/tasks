import { IsEmail, IsNotEmpty, IsOptional, Length } from 'class-validator';

export class CreateStudentDto {
  @IsNotEmpty()
  @Length(2, 100)
  name!: string;

  @IsEmail()
  email!: string;

  @IsOptional()
  course?: string;
}
