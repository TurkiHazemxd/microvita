// src/microgreens/microgreens.controller.ts
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { MicrogreensService } from './microgreens.service';
import { CreateMicrogreenDto } from './dto/create-microgreen.dto';
import { UpdateMicrogreenDto } from './dto/update-microgreen.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '../users/schemas/user.schema';
import { Public } from '../common/decorators/public.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
@Controller('microgreens')
export class MicrogreensController {
  constructor(private readonly microgreensService: MicrogreensService) {}

  @Public()
  @Get()
  async findAll(@Query('search') search?: string) {
    if (search) {
      return this.microgreensService.search(search);
    }
    return this.microgreensService.findAll();
  }

  @Public()
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.microgreensService.findOne(id);
  }

    // ← Add this to make it public
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.BIOLOGIST)
  async create(@Body() createMicrogreenDto: CreateMicrogreenDto) {
    return this.microgreensService.create(createMicrogreenDto);
  }

@Put(':id')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.BIOLOGIST)  // Add this to make it public (not recommended for production)
async update(@Param('id') id: string, @Body() updateMicrogreenDto: UpdateMicrogreenDto) {
  return this.microgreensService.update(id, updateMicrogreenDto);
}

@Delete(':id')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.BIOLOGIST)  // Add this line
async remove(@Param('id') id: string) {
  return this.microgreensService.remove(id);
}
}