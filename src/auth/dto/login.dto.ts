import { IsString, IsNotEmpty } from 'class-validator';

export class LoginDto {
  // For login, we just need username (or email) and password
  @IsString()
  @IsNotEmpty() // Can't be empty!
  usernameOrEmail: string; // Users can log in with either username or email

  @IsString()
  @IsNotEmpty()
  password: string;
}


