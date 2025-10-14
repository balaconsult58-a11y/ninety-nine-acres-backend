import { Injectable, NotFoundException } from '@nestjs/common';
import { PropertiesRepository } from './properties.repository';
import { CreatePropertyDto } from './dto/create-property.dto';

@Injectable()
export class PropertiesService {
  constructor(private readonly repo: PropertiesRepository) {}

  create(dto: CreatePropertyDto) { return this.repo.create(dto); }
  findAll() { return this.repo.find({}); }
  async findOne(id: string) {
    const p = await this.repo.findById(id);
    if (!p) throw new NotFoundException('Property not found');
    return p;
  }
  update(id: string, dto: Partial<CreatePropertyDto>) { return this.repo.updateById(id, dto as any); }
  remove(id: string) { return this.repo.deleteById(id); }
}
