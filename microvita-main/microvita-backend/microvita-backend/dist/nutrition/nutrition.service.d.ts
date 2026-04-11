import { Model } from 'mongoose';
import { NutritionalPlan, NutritionalPlanDocument } from './schemas/nutritional-plan.schema';
import { Treatment, TreatmentDocument } from './schemas/treatment.schema';
import { CreateNutritionalPlanDto } from './dto/create-nutritional-plan.dto';
import { UpdateNutritionalPlanDto } from './dto/update-nutritional-plan.dto';
import { CreateTreatmentDto } from './dto/create-treatment.dto';
import { UpdateTreatmentDto } from './dto/update-treatment.dto';
export declare class NutritionService {
    private planModel;
    private treatmentModel;
    constructor(planModel: Model<NutritionalPlanDocument>, treatmentModel: Model<TreatmentDocument>);
    createPlan(createPlanDto: CreateNutritionalPlanDto): Promise<NutritionalPlan>;
    findAllPlans(): Promise<NutritionalPlan[]>;
    findPlansByUser(userId: string): Promise<NutritionalPlan[]>;
    findPlansByNutritionist(nutritionistId: string): Promise<NutritionalPlan[]>;
    findPlanById(id: string): Promise<NutritionalPlan>;
    updatePlan(id: string, updatePlanDto: UpdateNutritionalPlanDto): Promise<NutritionalPlan>;
    deletePlan(id: string): Promise<void>;
    createTreatment(createTreatmentDto: CreateTreatmentDto): Promise<Treatment>;
    findAllTreatments(): Promise<Treatment[]>;
    findTreatmentsByMicrogreen(microgreenId: string): Promise<Treatment[]>;
    findTreatmentById(id: string): Promise<Treatment>;
    updateTreatment(id: string, updateTreatmentDto: UpdateTreatmentDto): Promise<Treatment>;
    deleteTreatment(id: string): Promise<void>;
}
