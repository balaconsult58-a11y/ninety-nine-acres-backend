import { Injectable } from '@nestjs/common';
import { VendorsRepository } from './vendors.repository';
import { CreateVendorDto } from './dto/create-vendor.dto';
import { UpdateVendorDto } from './dto/update-vendor.dto';

@Injectable()
export class VendorsService {
  constructor(private readonly repo: VendorsRepository) {}

  create(dto: CreateVendorDto) { return this.repo.create(dto); }
  findAll() { return this.repo.find({}); }
  findOne(id: string) { return this.repo.findById(id); }
  update(id: string, dto: UpdateVendorDto) { return this.repo.updateById(id, dto as any); }
  remove(id: string) { return this.repo.deleteById(id); }
}
