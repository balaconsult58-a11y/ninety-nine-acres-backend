import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private users: UsersService, private jwt: JwtService) {}

  async signup(dto: any) {
    const hash = await bcrypt.hash(dto.password, 10);
    const user = await this.users.create({ ...dto, password: hash });
    const token = await this.signToken(user.id, user.email, user.roles);
    return { user, token };
  }

  async login(email: string, password: string) {
    const user = await this.users.findByEmail(email);
    if (!user || !(await bcrypt.compare(password, user.password))) throw new UnauthorizedException('Invalid credentials');
    const token = await this.signToken(user.id, user.email, user.roles);
    return { user, token };
  }

  private async signToken(sub: string, email: string, roles: string[]) {
    const payload = { sub, email, roles };
    return this.jwt.signAsync(payload);
  }
}
