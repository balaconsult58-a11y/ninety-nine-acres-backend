import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Role } from '../../../common/constants/roles.enum';

@Schema({ timestamps: true })
export class User extends Document {
  @Prop({ unique: true, index: true }) email: string;
  @Prop() name: string;
  @Prop() password: string;
  @Prop({ type: [String], default: [Role.User] }) roles: string[];
}

export const UserSchema = SchemaFactory.createForClass(User);
