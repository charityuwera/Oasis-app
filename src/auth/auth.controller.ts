
import {
  Controller,
  Post,
  Body,
  Get,
  UseGuards,
  Request,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

// @Controller('auth') means all routes here start with /auth
// Like: /auth/register, /auth/login
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  // POST /auth/register - Sign up endpoint
  @Post('register')
  @HttpCode(HttpStatus.CREATED) // Return status code 201 (Created)
  async register(@Body() registerDto: RegisterDto) {
    // @Body() extracts data from the request body (the form data sent by frontend)
    return this.authService.register(registerDto);
  }

  // POST /auth/login - Login endpoint
  @Post('login')
  @HttpCode(HttpStatus.OK) // Return status code 200 (OK)
  async login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  // GET /auth/profile - Get my profile (PROTECTED ROUTE)
  @Get('profile')
  @UseGuards(JwtAuthGuard) // This guard checks if user has a valid token
  async getProfile(@Request() req) {
    // @Request() gives us access to the request object
    // req.user was added by JwtAuthGuard after validating the token
    return this.authService.getProfile(req.user.userId);
  }

  // GET /auth/me - Another way to get current user info
  @Get('me')
  @UseGuards(JwtAuthGuard)
  async getCurrentUser(@Request() req) {
    return {
      userId: req.user.userId,
      username: req.user.username,
      email: req.user.email,
    };
  }
}