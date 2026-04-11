import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type NutritionalPlanDocument = NutritionalPlan & Document;

@Schema({ timestamps: true })
export class NutritionalPlan {
  @Prop({ required: true, unique: true })
  id: string;

  @Prop({ required: true, type: Types.ObjectId, ref: 'User' })
  userId: Types.ObjectId;

  @Prop({ required: true, type: Types.ObjectId, ref: 'User' })
  nutritionistId: Types.ObjectId;

  @Prop({ required: true })
  title: string;

  @Prop()
  description: string;

  @Prop({ default: Date.now })
  dateCreation: Date;

  @Prop({ type: Date })
  startDate: Date;

  @Prop({ type: Date })
  endDate: Date;

  @Prop({ type: [String], default: [] })
  dailyMeals: {
    day: number;
    breakfast: string[];
    lunch: string[];
    dinner: string[];
    snacks: string[];
    microgreens: string[];
  }[];

  @Prop({ type: [String], default: [] })
  recommendations: string[];

  @Prop({ type: [String], default: [] })
  supplements: string[];

  @Prop({ default: 'active', enum: ['active', 'completed', 'expired'] })
  status: string;

  @Prop({ default: 0 })
  progress: number;
}

export const NutritionalPlanSchema = SchemaFactory.createForClass(NutritionalPlan);