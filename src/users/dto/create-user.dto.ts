import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    description: 'User email address',
    example: 'user@example.com',
  })
  @IsEmail({}, { message: 'user.invalidEmail' })
  @IsNotEmpty({ message: 'user.emailRequired' })
  email: string;

  @ApiProperty({
    description: 'User full name',
    example: 'John Doe',
    minLength: 2,
  })
  @IsString()
  @IsNotEmpty({ message: 'user.nameRequired' })
  @MinLength(2, { message: 'user.nameMinLength' })
  name: string;
}
