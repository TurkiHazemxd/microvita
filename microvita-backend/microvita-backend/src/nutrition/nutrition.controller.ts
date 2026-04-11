import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { NutritionService } from './nutrition.service';
import { CreateNutritionalPlanDto } from './dto/create-nutritional-plan.dto';
import { UpdateNutritionalPlanDto } from './dto/update-nutritional-plan.dto';
import { CreateTreatmentDto } from './dto/create-treatment.dto';
import { UpdateTreatmentDto } from './dto/update-treatment.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '../users/schemas/user.schema';
import { Public } from '../common/decorators/public.decorator';

@Controller('nutrition')
@UseGuards(JwtAuthGuard)
export class NutritionController {
  constructor(private readonly nutritionService: NutritionService) {}

  // ==================== Nutritional Plans ====================
  @Get('plans')
  async getPlans(@Request() req) {
    // Nutritionist sees their plans, consumer sees their own plans
    if (req.user.role === UserRole.NUTRITIONIST) {
      return this.nutritionService.findPlansByNutritionist(req.user.userId);
    }
    return this.nutritionService.findPlansByUser(req.user.userId);
  }

  @Get('plans/all')
  @Roles(UserRole.ADMIN, UserRole.NUTRITIONIST)
  async getAllPlans() {
    return this.nutritionService.findAllPlans();
  }

  @Get('plans/:id')
  async getPlanById(@Param('id') id: string) {
    return this.nutritionService.findPlanById(id);
  }

  @Post('plans')
  @Roles(UserRole.NUTRITIONIST, UserRole.ADMIN)
  async createPlan(@Body() createPlanDto: CreateNutritionalPlanDto) {
    return this.nutritionService.createPlan(createPlanDto);
  }

  @Put('plans/:id')
  @Roles(UserRole.NUTRITIONIST, UserRole.ADMIN)
  async updatePlan(@Param('id') id: string, @Body() updatePlanDto: UpdateNutritionalPlanDto) {
    return this.nutritionService.updatePlan(id, updatePlanDto);
  }

  @Delete('plans/:id')
  @Roles(UserRole.NUTRITIONIST, UserRole.ADMIN)
  async deletePlan(@Param('id') id: string) {
    return this.nutritionService.deletePlan(id);
  }

  // ==================== Treatments ====================
  @Get('treatments')
  @Public()
  async getAllTreatments() {
    return this.nutritionService.findAllTreatments();
  }

  @Get('treatments/microgreen/:microgreenId')
  @Public()
  async getTreatmentsByMicrogreen(@Param('microgreenId') microgreenId: string) {
    return this.nutritionService.findTreatmentsByMicrogreen(microgreenId);
  }

  @Get('treatments/:id')
  @Public()
  async getTreatmentById(@Param('id') id: string) {
    return this.nutritionService.findTreatmentById(id);
  }

  @Post('treatments')
  @Roles(UserRole.NUTRITIONIST, UserRole.ADMIN)
  async createTreatment(@Body() createTreatmentDto: CreateTreatmentDto) {
    return this.nutritionService.createTreatment(createTreatmentDto);
  }

  @Put('treatments/:id')
  @Roles(UserRole.NUTRITIONIST, UserRole.ADMIN)
  async updateTreatment(@Param('id') id: string, @Body() updateTreatmentDto: UpdateTreatmentDto) {
    return this.nutritionService.updateTreatment(id, updateTreatmentDto);
  }

  @Delete('treatments/:id')
  @Roles(UserRole.NUTRITIONIST, UserRole.ADMIN)
  async deleteTreatment(@Param('id') id: string) {
    return this.nutritionService.deleteTreatment(id);
  }
}