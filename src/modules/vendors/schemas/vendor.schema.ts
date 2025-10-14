import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Vendor extends Document {
  @Prop({ required: true }) name: string;
  @Prop() contactEmail: string;
  @Prop() phone: string;
  @Prop() address: string;
}
export const VendorSchema = SchemaFactory.createForClass(Vendor);
