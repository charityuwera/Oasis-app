import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { AuthService } from '../auth.service';

// This strategy is the "TICKET CHECKER" for JWT tokens
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private configService: ConfigService,
    private authService: AuthService,
  ) {
    super({
      // WHERE to find the token? In the "Authorization" header
      // Frontend sends: Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),

      // Should we ignore expired tokens? NO!
      ignoreExpiration: false,

      // What's the secret key to decode the token?
      secretOrKey: configService.get('JWT_SECRET'),
    });
  }

  // This method runs AFTER the token is decoded
  // "payload" is the data we put inside the token (userId, username, email)
  async validate(payload: any) {
    // Check if the user still exists and is active
    const user = await this.authService.validateUser(payload.sub);

    if (!user) {
      throw new UnauthorizedException('Invalid token');
    }

    // This object gets attached to the request as req.user
    return {
      userId: user.id,
      username: user.username,
      email: user.email,
    };
  }
}