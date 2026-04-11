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
exports.NutritionService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const nutritional_plan_schema_1 = require("./schemas/nutritional-plan.schema");
const treatment_schema_1 = require("./schemas/treatment.schema");
let NutritionService = class NutritionService {
    constructor(planModel, treatmentModel) {
        this.planModel = planModel;
        this.treatmentModel = treatmentModel;
    }
    async createPlan(createPlanDto) {
        const plan = new this.planModel({
            ...createPlanDto,
            id: new Date().getTime().toString(),
            userId: new mongoose_2.Types.ObjectId(createPlanDto.userId),
            nutritionistId: new mongoose_2.Types.ObjectId(createPlanDto.nutritionistId),
            dateCreation: new Date(createPlanDto.dateCreation),
        });
        return plan.save();
    }
    async findAllPlans() {
        return this.planModel.find().exec();
    }
    async findPlansByUser(userId) {
        return this.planModel.find({ userId: new mongoose_2.Types.ObjectId(userId) }).exec();
    }
    async findPlansByNutritionist(nutritionistId) {
        return this.planModel.find({ nutritionistId: new mongoose_2.Types.ObjectId(nutritionistId) }).exec();
    }
    async findPlanById(id) {
        const plan = await this.planModel.findOne({ id }).exec();
        if (!plan) {
            throw new common_1.NotFoundException(`Nutritional plan with id ${id} not found`);
        }
        return plan;
    }
    async updatePlan(id, updatePlanDto) {
        const plan = await this.planModel.findOneAndUpdate({ id }, updatePlanDto, { new: true }).exec();
        if (!plan) {
            throw new common_1.NotFoundException(`Nutritional plan with id ${id} not found`);
        }
        return plan;
    }
    async deletePlan(id) {
        const result = await this.planModel.findOneAndDelete({ id }).exec();
        if (!result) {
            throw new common_1.NotFoundException(`Nutritional plan with id ${id} not found`);
        }
    }
    async createTreatment(createTreatmentDto) {
        const treatment = new this.treatmentModel({
            ...createTreatmentDto,
            id: new Date().getTime().toString(),
            dateCreation: new Date(createTreatmentDto.dateCreation),
            microgreenId: createTreatmentDto.microgreenId ? new mongoose_2.Types.ObjectId(createTreatmentDto.microgreenId) : null,
        });
        return treatment.save();
    }
    async findAllTreatments() {
        return this.treatmentModel.find().populate('microgreenId').exec();
    }
    async findTreatmentsByMicrogreen(microgreenId) {
        return this.treatmentModel.find({ microgreenId: new mongoose_2.Types.ObjectId(microgreenId) }).exec();
    }
    async findTreatmentById(id) {
        const treatment = await this.treatmentModel.findOne({ id }).populate('microgreenId').exec();
        if (!treatment) {
            throw new common_1.NotFoundException(`Treatment with id ${id} not found`);
        }
        return treatment;
    }
    async updateTreatment(id, updateTreatmentDto) {
        const treatment = await this.treatmentModel.findOneAndUpdate({ id }, updateTreatmentDto, { new: true }).exec();
        if (!treatment) {
            throw new common_1.NotFoundException(`Treatment with id ${id} not found`);
        }
        return treatment;
    }
    async deleteTreatment(id) {
        const result = await this.treatmentModel.findOneAndDelete({ id }).exec();
        if (!result) {
            throw new common_1.NotFoundException(`Treatment with id ${id} not found`);
        }
    }
};
exports.NutritionService = NutritionService;
exports.NutritionService = NutritionService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(nutritional_plan_schema_1.NutritionalPlan.name)),
    __param(1, (0, mongoose_1.InjectModel)(treatment_schema_1.Treatment.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model])
], NutritionService);
//# sourceMappingURL=nutrition.service.js.map