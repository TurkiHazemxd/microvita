import { Model } from 'mongoose';
import { FavoriteDocument } from './schemas/favorite.schema';
import { MicrogreenDocument } from '../microgreens/schemas/microgreen.schema';
import { RecipeDocument } from '../recipes/schemas/recipe.schema';
export declare class FavoritesService {
    private favoriteModel;
    private microgreenModel;
    private recipeModel;
    constructor(favoriteModel: Model<FavoriteDocument>, microgreenModel: Model<MicrogreenDocument>, recipeModel: Model<RecipeDocument>);
    toggleFavorite(userId: string, type: 'microgreen' | 'recipe', itemId: string): Promise<{
        isFavorite: boolean;
    }>;
    removeFavorite(userId: string, type: 'microgreen' | 'recipe', itemId: string): Promise<void>;
    getFavorites(userId: string): Promise<any[]>;
}
