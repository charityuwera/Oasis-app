import { IsString, IsOptional, MaxLength, IsBoolean } from 'class-validator';

export class UpdateProfileDto {
  // All fields optional because users might only want to update one thing
  @IsOptional()
  @IsString()
  @MaxLength(50)
  displayName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  bio?: string;

  @IsOptional()
  @IsString()
  ageRange?: string;

  @IsOptional()
  @IsString()
  location?: string;

  @IsOptional()
  @IsString()
  avatarUrl?: string;

  @IsOptional()
  @IsBoolean() // True or false
  biometricEnabled?: boolean;

  @IsOptional()
  preferences?: {
    notifications?: boolean;
    theme?: 'light' | 'dark';
    language?: string;
    dailyQuotes?: boolean;
  };
}
