import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Vendor } from '../../vendors/schemas/vendor.schema';

@Schema({ timestamps: true })
export class Property extends Document {
  @Prop({ required: true }) title: string;
  @Prop() description: string;
  @Prop({ type: Types.ObjectId, ref: Vendor.name, required: true }) vendorId: Types.ObjectId;
  @Prop() address: string;
  @Prop() price: number;
  @Prop({ type: [String], default: [] }) images: string[];
}

export const PropertySchema = SchemaFactory.createForClass(Property);
