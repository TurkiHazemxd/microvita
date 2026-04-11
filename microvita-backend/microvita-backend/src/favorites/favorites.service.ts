import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Favorite, FavoriteDocument } from './schemas/favorite.schema';
import { Microgreen, MicrogreenDocument } from '../microgreens/schemas/microgreen.schema';
import { Recipe, RecipeDocument } from '../recipes/schemas/recipe.schema';

@Injectable()
export class FavoritesService {
  constructor(
    @InjectModel(Favorite.name) private favoriteModel: Model<FavoriteDocument>,
    @InjectModel(Microgreen.name) private microgreenModel: Model<MicrogreenDocument>,
    @InjectModel(Recipe.name) private recipeModel: Model<RecipeDocument>,
  ) {}

  async toggleFavorite(userId: string, type: 'microgreen' | 'recipe', itemId: string): Promise<{ isFavorite: boolean }> {
    const existing = await this.favoriteModel.findOne({
      userId: new Types.ObjectId(userId),
      ...(type === 'microgreen' ? { microgreenId: new Types.ObjectId(itemId) } : { recipeId: new Types.ObjectId(itemId) }),
    });

    if (existing) {
      await this.favoriteModel.deleteOne({ _id: existing._id });
      return { isFavorite: false };
    }

    const favorite = new this.favoriteModel({
      userId: new Types.ObjectId(userId),
      type,
      ...(type === 'microgreen' ? { microgreenId: new Types.ObjectId(itemId) } : { recipeId: new Types.ObjectId(itemId) }),
    });

    await favorite.save();
    return { isFavorite: true };
  }

  async removeFavorite(userId: string, type: 'microgreen' | 'recipe', itemId: string): Promise<void> {
    await this.favoriteModel.deleteOne({
      userId: new Types.ObjectId(userId),
      ...(type === 'microgreen' ? { microgreenId: new Types.ObjectId(itemId) } : { recipeId: new Types.ObjectId(itemId) }),
    });
  }

  async getFavorites(userId: string): Promise<any[]> {
    const favorites = await this.favoriteModel
      .find({ userId: new Types.ObjectId(userId) })
      .populate('microgreenId')
      .populate('recipeId')
      .exec();

    return favorites.map(fav => ({
      id: fav._id,
      type: fav.type,
      addedAt: fav.createdAt,
      ...(fav.type === 'microgreen' && fav.microgreenId ? {
        name: (fav.microgreenId as any).name,
        rating: (fav.microgreenId as any).rating,
        image: (fav.microgreenId as any).images?.[0],
        benefits: (fav.microgreenId as any).benefits,
        taste: (fav.microgreenId as any).taste,
      } : {}),
      ...(fav.type === 'recipe' && fav.recipeId ? {
        name: (fav.recipeId as any).name,
        author: (fav.recipeId as any).author,
        rating: (fav.recipeId as any).rating,
        time: (fav.recipeId as any).time,
        image: (fav.recipeId as any).image,
      } : {}),
    }));
  }
}