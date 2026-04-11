import { NutritionService } from './nutrition.service';
import { CreateNutritionalPlanDto } from './dto/create-nutritional-plan.dto';
import { UpdateNutritionalPlanDto } from './dto/update-nutritional-plan.dto';
import { CreateTreatmentDto } from './dto/create-treatment.dto';
import { UpdateTreatmentDto } from './dto/update-treatment.dto';
export declare class NutritionController {
    private readonly nutritionService;
    constructor(nutritionService: NutritionService);
    getPlans(req: any): Promise<import("./schemas/nutritional-plan.schema").NutritionalPlan[]>;
    getAllPlans(): Promise<import("./schemas/nutritional-plan.schema").NutritionalPlan[]>;
    getPlanById(id: string): Promise<import("./schemas/nutritional-plan.schema").NutritionalPlan>;
    createPlan(createPlanDto: CreateNutritionalPlanDto): Promise<import("./schemas/nutritional-plan.schema").NutritionalPlan>;
    updatePlan(id: string, updatePlanDto: UpdateNutritionalPlanDto): Promise<import("./schemas/nutritional-plan.schema").NutritionalPlan>;
    deletePlan(id: string): Promise<void>;
    getAllTreatments(): Promise<import("./schemas/treatment.schema").Treatment[]>;
    getTreatmentsByMicrogreen(microgreenId: string): Promise<import("./schemas/treatment.schema").Treatment[]>;
    getTreatmentById(id: string): Promise<import("./schemas/treatment.schema").Treatment>;
    createTreatment(createTreatmentDto: CreateTreatmentDto): Promise<import("./schemas/treatment.schema").Treatment>;
    updateTreatment(id: string, updateTreatmentDto: UpdateTreatmentDto): Promise<import("./schemas/treatment.schema").Treatment>;
    deleteTreatment(id: string): Promise<void>;
}
