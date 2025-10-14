import { Injectable } from '@nestjs/common';
import { BaseRepository } from '../../common/database/base/base.repository';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Property } from './schemas/property.schema';

@Injectable()
export class PropertiesRepository extends BaseRepository<Property> {
  constructor(@InjectModel(Property.name) model: Model<Property>) { super(model); }
}
