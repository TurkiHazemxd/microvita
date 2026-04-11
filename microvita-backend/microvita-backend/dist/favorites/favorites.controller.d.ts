import { FavoritesService } from './favorites.service';
export declare class FavoritesController {
    private readonly favoritesService;
    constructor(favoritesService: FavoritesService);
    getFavorites(req: any): Promise<any[]>;
    toggleFavorite(req: any, type: 'microgreen' | 'recipe', id: string): Promise<{
        isFavorite: boolean;
    }>;
    removeFavorite(req: any, type: 'microgreen' | 'recipe', id: string): Promise<void>;
}
