import {
  IsEmail,
  IsString,
  MinLength,
  MaxLength,
  Matches,
  IsOptional,
} from 'class-validator';

// DTO = Data Transfer Object
// Think of it like a CHECKLIST that makes sure people fill forms correctly!

export class RegisterDto {
  // USERNAME rules:
  @IsString() // Must be text (not a number or emoji)
  @MinLength(3) // At least 3 characters long
  @MaxLength(20) // Not longer than 20 characters
  @Matches(/^[a-zA-Z0-9_-]+$/, {
    // Only letters, numbers, underscore, and dash allowed
    message: 'Username can only contain letters, numbers, underscore and dash',
  })
  username: string;

  // EMAIL rules:
  @IsEmail({}, { message: 'Please provide a valid email address' })
  // @IsEmail() checks if it looks like: something@something.com
  email: string;

  // PASSWORD rules:
  @IsString()
  @MinLength(8) // At least 8 characters (security!)
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, {
    // This scary looking thing checks:
    // - At least one lowercase letter (a-z)
    // - At least one uppercase letter (A-Z)
    // - At least one number (0-9)
    // - At least one special character (@$!%*?&)
    message:
      'Password must contain uppercase, lowercase, number and special character',
  })
  password: string;

  // OPTIONAL fields (users can skip these during signup):
  @IsOptional() // This means: "It's okay if this is empty"
  @IsString()
  @MaxLength(50)
  displayName?: string; // The "?" means optional

  @IsOptional()
  @IsString()
  @MaxLength(500)
  bio?: string;

  @IsOptional()
  @IsString()
  ageRange?: string; // Example: "20-30", "30-40"

  @IsOptional()
  @IsString()
  location?: string; // Example: "Kigali, Rwanda"
}



