import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type FavoriteDocument = Favorite & Document;

@Schema({ timestamps: true })
export class Favorite {
  @Prop({ required: true, type: Types.ObjectId, ref: 'User' })
  userId: Types.ObjectId;

  @Prop({ required: true, enum: ['microgreen', 'recipe'] })
  type: string;

  @Prop({ type: Types.ObjectId, ref: 'Microgreen', required: false })
  microgreenId?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Recipe', required: false })
  recipeId?: Types.ObjectId;

  @Prop({ default: Date.now })
  createdAt: Date;
}

export const FavoriteSchema = SchemaFactory.createForClass(Favorite);

FavoriteSchema.index({ userId: 1, microgreenId: 1 }, { unique: true, sparse: true });
FavoriteSchema.index({ userId: 1, recipeId: 1 }, { unique: true, sparse: true });