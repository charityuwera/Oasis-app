import { Injectable, ExecutionContext } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

// This is the BOUNCER at the club door!
// If you don't have a valid token, you can't get in
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  // This guard automatically:
  // 1. Extracts the token from the Authorization header
  // 2. Calls JwtStrategy.validate()
  // 3. If valid, lets the request through
  // 4. If invalid, throws UnauthorizedException

  canActivate(context: ExecutionContext) {
    // Add custom logic here if needed
    // For now, just use the default behavior
    return super.canActivate(context);
  }
}