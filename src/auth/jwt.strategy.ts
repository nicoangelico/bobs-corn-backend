import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { JwtPayload } from 'src/public/interfaces';

export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'changeThisKey',
    });
  }

  validate(payload: JwtPayload): JwtPayload {
    if (!payload._id || !payload.role) throw new Error('Invalid payload');

    return payload;
  }
}
