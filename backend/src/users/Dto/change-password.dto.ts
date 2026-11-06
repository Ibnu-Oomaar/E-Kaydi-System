import { IsNotEmpty, IsString, MinLength, MaxLength } from 'class-validator';

export class ChangePasswordDto {
  @IsString()
  @IsNotEmpty()
  current_password: string;

  @IsString()
  @MinLength(8)
  @MaxLength(64)
  new_password: string;

  @IsString()
  @IsNotEmpty()
  confirm_new_password: string;
}
