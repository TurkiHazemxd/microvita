import { Controller, Get, Post, Delete, Param, UseGuards, Request } from '@nestjs/common';
import { FavoritesService } from './favorites.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { Public } from '../common/decorators/public.decorator';

@Controller('favorites')
@UseGuards(JwtAuthGuard)
export class FavoritesController {
  constructor(private readonly favoritesService: FavoritesService) {}

  @Get()
  async getFavorites(@Request() req) {
    return this.favoritesService.getFavorites(req.user.userId);
  }

  @Post(':type/:id')
  async toggleFavorite(
    @Request() req,
    @Param('type') type: 'microgreen' | 'recipe',
    @Param('id') id: string,
  ) {
    return this.favoritesService.toggleFavorite(req.user.userId, type, id);
  }

  @Delete(':type/:id')
  async removeFavorite(
    @Request() req,
    @Param('type') type: 'microgreen' | 'recipe',
    @Param('id') id: string,
  ) {
    return this.favoritesService.removeFavorite(req.user.userId, type, id);
  }
}