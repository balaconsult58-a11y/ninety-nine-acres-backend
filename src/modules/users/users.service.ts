import { Injectable, NotFoundException } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(private readonly repo: UsersRepository) {}

  create(dto: CreateUserDto) { return this.repo.create(dto); }
  findAll() { return this.repo.find({}); }
  async findOne(id: string) {
    const u = await this.repo.findById(id);
    if (!u) throw new NotFoundException('User not found');
    return u;
  }
  findByEmail(email: string) { return this.repo.findByEmail(email); }
  update(id: string, dto: UpdateUserDto) { return this.repo.updateById(id, dto as any); }
  remove(id: string) { return this.repo.deleteById(id); }
}
