import { Injectable } from '@nestjs/common';
import { BaseRepository } from '../../common/database/base/base.repository';
import { Vendor } from './schemas/vendor.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class VendorsRepository extends BaseRepository<Vendor> {
  constructor(@InjectModel(Vendor.name) model: Model<Vendor>) { super(model); }
}
