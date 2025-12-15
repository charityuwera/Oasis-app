import {
  Injectable,
  ConflictException,
  UnauthorizedException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../users/entities/user.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

// @Injectable() means: "Hey NestJS, you can inject this service into other places!"
// Think of it like a tool that other parts of your app can borrow
@Injectable()
export class AuthService {
  constructor(
    // @InjectRepository gives us access to the User table in database
    // Think of it like getting the key to the filing cabinet
    @InjectRepository(User)
    private userRepository: Repository<User>,

    // JwtService helps us create login tokens (like special tickets)
    private jwtService: JwtService,
  ) {}

  // ==========================================
  // REGISTER (Sign Up) - Create new account
  // ==========================================
  async register(registerDto: RegisterDto) {
    // Step 1: Check if username already exists
    const existingUser = await this.userRepository.findOne({
      where: [
        { username: registerDto.username }, // Check username
        { email: registerDto.email }, // Check email
      ],
    });

    // If we found someone with that username or email, STOP!
    if (existingUser) {
      throw new ConflictException('Username or email already exists');
      // ConflictException = "Error! This already exists!"
    }

    // Step 2: Hash (scramble) the password
    // We NEVER store passwords as plain text!
    // bcrypt.hash() turns "myPassword123" into something like: "$2b$10$xyzabc..."
    const saltRounds = 10; // How many times to scramble it (10 is good and secure)
    const hashedPassword = await bcrypt.hash(registerDto.password, saltRounds);

    // Step 3: Create the new user object
    const newUser = this.userRepository.create({
      username: registerDto.username,
      email: registerDto.email,
      password: hashedPassword, // Save the scrambled password!
      displayName: registerDto.displayName,
      bio: registerDto.bio,
      ageRange: registerDto.ageRange,
      location: registerDto.location,
    });

    // Step 4: Save to database
    const savedUser = await this.userRepository.save(newUser);

    // Step 5: Create a JWT token (login ticket)
    const token = this.generateToken(savedUser);

    // Step 6: Remove password before sending back (security!)
    const { password, ...userWithoutPassword } = savedUser;

    // Return the user info and token
    return {
      message: 'Account created successfully',
      user: userWithoutPassword,
      token,
    };
  }

  // ==========================================
  // LOGIN - Let existing users sign in
  // ==========================================
  async login(loginDto: LoginDto) {
    // Step 1: Find the user by username OR email
    const user = await this.userRepository.findOne({
      where: [
        { username: loginDto.usernameOrEmail },
        { email: loginDto.usernameOrEmail },
      ],
    });

    // If user doesn't exist, throw error
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
      // We say "Invalid credentials" instead of "User not found"
      // This way hackers can't figure out which usernames exist!
    }

    // Step 2: Check if password is correct
    // bcrypt.compare() compares the plain password with the hashed one
    const isPasswordValid = await bcrypt.compare(
      loginDto.password,
      user.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Step 3: Check if account is active
    if (!user.isActive) {
      throw new UnauthorizedException('Account is suspended');
    }

    // Step 4: Update last login time
    user.lastLogin = new Date();
    await this.userRepository.save(user);

    // Step 5: Create JWT token
    const token = this.generateToken(user);

    // Step 6: Remove password before sending
    const { password, ...userWithoutPassword } = user;

    return {
      message: 'Login successful',
      user: userWithoutPassword,
      token,
    };
  }

  // ==========================================
  // GENERATE TOKEN - Create JWT (login ticket)
  // ==========================================
  private generateToken(user: User): string {
    // The payload is the information we put inside the token
    const payload = {
      sub: user.id, // "sub" means "subject" (who is this token for?)
      username: user.username,
      email: user.email,
    };

    // this.jwtService.sign() creates the token
    // It's like creating a special ticket that expires after 7 days
    return this.jwtService.sign(payload);
  }

  // ==========================================
  // VALIDATE USER - Check if token is valid
  // ==========================================
  async validateUser(userId: string): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (!user.isActive) {
      throw new UnauthorizedException('Account is suspended');
    }

    return user;
  }

  // ==========================================
  // GET PROFILE - Get user's own profile
  // ==========================================
  async getProfile(userId: string) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Remove password before sending
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}
