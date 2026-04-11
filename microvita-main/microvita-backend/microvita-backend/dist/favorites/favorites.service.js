"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FavoritesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const favorite_schema_1 = require("./schemas/favorite.schema");
const microgreen_schema_1 = require("../microgreens/schemas/microgreen.schema");
const recipe_schema_1 = require("../recipes/schemas/recipe.schema");
let FavoritesService = class FavoritesService {
    constructor(favoriteModel, microgreenModel, recipeModel) {
        this.favoriteModel = favoriteModel;
        this.microgreenModel = microgreenModel;
        this.recipeModel = recipeModel;
    }
    async toggleFavorite(userId, type, itemId) {
        const existing = await this.favoriteModel.findOne({
            userId: new mongoose_2.Types.ObjectId(userId),
            ...(type === 'microgreen' ? { microgreenId: new mongoose_2.Types.ObjectId(itemId) } : { recipeId: new mongoose_2.Types.ObjectId(itemId) }),
        });
        if (existing) {
            await this.favoriteModel.deleteOne({ _id: existing._id });
            return { isFavorite: false };
        }
        const favorite = new this.favoriteModel({
            userId: new mongoose_2.Types.ObjectId(userId),
            type,
            ...(type === 'microgreen' ? { microgreenId: new mongoose_2.Types.ObjectId(itemId) } : { recipeId: new mongoose_2.Types.ObjectId(itemId) }),
        });
        await favorite.save();
        return { isFavorite: true };
    }
    async removeFavorite(userId, type, itemId) {
        await this.favoriteModel.deleteOne({
            userId: new mongoose_2.Types.ObjectId(userId),
            ...(type === 'microgreen' ? { microgreenId: new mongoose_2.Types.ObjectId(itemId) } : { recipeId: new mongoose_2.Types.ObjectId(itemId) }),
        });
    }
    async getFavorites(userId) {
        const favorites = await this.favoriteModel
            .find({ userId: new mongoose_2.Types.ObjectId(userId) })
            .populate('microgreenId')
            .populate('recipeId')
            .exec();
        return favorites.map(fav => ({
            id: fav._id,
            type: fav.type,
            addedAt: fav.createdAt,
            ...(fav.type === 'microgreen' && fav.microgreenId ? {
                name: fav.microgreenId.name,
                rating: fav.microgreenId.rating,
                image: fav.microgreenId.images?.[0],
                benefits: fav.microgreenId.benefits,
                taste: fav.microgreenId.taste,
            } : {}),
            ...(fav.type === 'recipe' && fav.recipeId ? {
                name: fav.recipeId.name,
                author: fav.recipeId.author,
                rating: fav.recipeId.rating,
                time: fav.recipeId.time,
                image: fav.recipeId.image,
            } : {}),
        }));
    }
};
exports.FavoritesService = FavoritesService;
exports.FavoritesService = FavoritesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(favorite_schema_1.Favorite.name)),
    __param(1, (0, mongoose_1.InjectModel)(microgreen_schema_1.Microgreen.name)),
    __param(2, (0, mongoose_1.InjectModel)(recipe_schema_1.Recipe.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model])
], FavoritesService);
//# sourceMappingURL=favorites.service.js.map