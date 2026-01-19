import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type BranchDocument = Branch & Document;

@Schema({ timestamps: true })
export class Branch {

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  adminId: Types.ObjectId;

  @Prop({ required: true })
  name: string;

  @Prop({ unique: true })
  email: string;

  @Prop({ required: true })
  address: string;

  @Prop({ default: null })
  contact: string;

  @Prop({ default: null })
  logo: string;

  @Prop({ required: true })
  city: string;

  @Prop({ required: true })
  state: string;
}

export const BranchSchema = SchemaFactory.createForClass(Branch);
