import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { NutritionalPlan, NutritionalPlanDocument } from './schemas/nutritional-plan.schema';
import { Treatment, TreatmentDocument } from './schemas/treatment.schema';
import { CreateNutritionalPlanDto } from './dto/create-nutritional-plan.dto';
import { UpdateNutritionalPlanDto } from './dto/update-nutritional-plan.dto';
import { CreateTreatmentDto } from './dto/create-treatment.dto';
import { UpdateTreatmentDto } from './dto/update-treatment.dto';

@Injectable()
export class NutritionService {
  constructor(
    @InjectModel(NutritionalPlan.name) private planModel: Model<NutritionalPlanDocument>,
    @InjectModel(Treatment.name) private treatmentModel: Model<TreatmentDocument>,
  ) {}

  // ==================== Nutritional Plans ====================
  async createPlan(createPlanDto: CreateNutritionalPlanDto): Promise<NutritionalPlan> {
    const plan = new this.planModel({
      ...createPlanDto,
      id: new Date().getTime().toString(),
      userId: new Types.ObjectId(createPlanDto.userId),
      nutritionistId: new Types.ObjectId(createPlanDto.nutritionistId),
      dateCreation: new Date(createPlanDto.dateCreation),
    });
    return plan.save();
  }

  async findAllPlans(): Promise<NutritionalPlan[]> {
    return this.planModel.find().exec();
  }

  async findPlansByUser(userId: string): Promise<NutritionalPlan[]> {
    return this.planModel.find({ userId: new Types.ObjectId(userId) }).exec();
  }

  async findPlansByNutritionist(nutritionistId: string): Promise<NutritionalPlan[]> {
    return this.planModel.find({ nutritionistId: new Types.ObjectId(nutritionistId) }).exec();
  }

  async findPlanById(id: string): Promise<NutritionalPlan> {
    const plan = await this.planModel.findOne({ id }).exec();
    if (!plan) {
      throw new NotFoundException(`Nutritional plan with id ${id} not found`);
    }
    return plan;
  }

  async updatePlan(id: string, updatePlanDto: UpdateNutritionalPlanDto): Promise<NutritionalPlan> {
    const plan = await this.planModel.findOneAndUpdate({ id }, updatePlanDto, { new: true }).exec();
    if (!plan) {
      throw new NotFoundException(`Nutritional plan with id ${id} not found`);
    }
    return plan;
  }

  async deletePlan(id: string): Promise<void> {
    const result = await this.planModel.findOneAndDelete({ id }).exec();
    if (!result) {
      throw new NotFoundException(`Nutritional plan with id ${id} not found`);
    }
  }

  // ==================== Treatments ====================
  async createTreatment(createTreatmentDto: CreateTreatmentDto): Promise<Treatment> {
    const treatment = new this.treatmentModel({
      ...createTreatmentDto,
      id: new Date().getTime().toString(),
      dateCreation: new Date(createTreatmentDto.dateCreation),
      microgreenId: createTreatmentDto.microgreenId ? new Types.ObjectId(createTreatmentDto.microgreenId) : null,
    });
    return treatment.save();
  }

  async findAllTreatments(): Promise<Treatment[]> {
    return this.treatmentModel.find().populate('microgreenId').exec();
  }

  async findTreatmentsByMicrogreen(microgreenId: string): Promise<Treatment[]> {
    return this.treatmentModel.find({ microgreenId: new Types.ObjectId(microgreenId) }).exec();
  }

  async findTreatmentById(id: string): Promise<Treatment> {
    const treatment = await this.treatmentModel.findOne({ id }).populate('microgreenId').exec();
    if (!treatment) {
      throw new NotFoundException(`Treatment with id ${id} not found`);
    }
    return treatment;
  }

  async updateTreatment(id: string, updateTreatmentDto: UpdateTreatmentDto): Promise<Treatment> {
    const treatment = await this.treatmentModel.findOneAndUpdate({ id }, updateTreatmentDto, { new: true }).exec();
    if (!treatment) {
      throw new NotFoundException(`Treatment with id ${id} not found`);
    }
    return treatment;
  }

  async deleteTreatment(id: string): Promise<void> {
    const result = await this.treatmentModel.findOneAndDelete({ id }).exec();
    if (!result) {
      throw new NotFoundException(`Treatment with id ${id} not found`);
    }
  }
}