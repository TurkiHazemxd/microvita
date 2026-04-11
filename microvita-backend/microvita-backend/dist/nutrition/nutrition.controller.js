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
exports.NutritionController = void 0;
const common_1 = require("@nestjs/common");
const nutrition_service_1 = require("./nutrition.service");
const create_nutritional_plan_dto_1 = require("./dto/create-nutritional-plan.dto");
const update_nutritional_plan_dto_1 = require("./dto/update-nutritional-plan.dto");
const create_treatment_dto_1 = require("./dto/create-treatment.dto");
const update_treatment_dto_1 = require("./dto/update-treatment.dto");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const user_schema_1 = require("../users/schemas/user.schema");
const public_decorator_1 = require("../common/decorators/public.decorator");
let NutritionController = class NutritionController {
    constructor(nutritionService) {
        this.nutritionService = nutritionService;
    }
    async getPlans(req) {
        if (req.user.role === user_schema_1.UserRole.NUTRITIONIST) {
            return this.nutritionService.findPlansByNutritionist(req.user.userId);
        }
        return this.nutritionService.findPlansByUser(req.user.userId);
    }
    async getAllPlans() {
        return this.nutritionService.findAllPlans();
    }
    async getPlanById(id) {
        return this.nutritionService.findPlanById(id);
    }
    async createPlan(createPlanDto) {
        return this.nutritionService.createPlan(createPlanDto);
    }
    async updatePlan(id, updatePlanDto) {
        return this.nutritionService.updatePlan(id, updatePlanDto);
    }
    async deletePlan(id) {
        return this.nutritionService.deletePlan(id);
    }
    async getAllTreatments() {
        return this.nutritionService.findAllTreatments();
    }
    async getTreatmentsByMicrogreen(microgreenId) {
        return this.nutritionService.findTreatmentsByMicrogreen(microgreenId);
    }
    async getTreatmentById(id) {
        return this.nutritionService.findTreatmentById(id);
    }
    async createTreatment(createTreatmentDto) {
        return this.nutritionService.createTreatment(createTreatmentDto);
    }
    async updateTreatment(id, updateTreatmentDto) {
        return this.nutritionService.updateTreatment(id, updateTreatmentDto);
    }
    async deleteTreatment(id) {
        return this.nutritionService.deleteTreatment(id);
    }
};
exports.NutritionController = NutritionController;
__decorate([
    (0, common_1.Get)('plans'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], NutritionController.prototype, "getPlans", null);
__decorate([
    (0, common_1.Get)('plans/all'),
    (0, roles_decorator_1.Roles)(user_schema_1.UserRole.ADMIN, user_schema_1.UserRole.NUTRITIONIST),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], NutritionController.prototype, "getAllPlans", null);
__decorate([
    (0, common_1.Get)('plans/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], NutritionController.prototype, "getPlanById", null);
__decorate([
    (0, common_1.Post)('plans'),
    (0, roles_decorator_1.Roles)(user_schema_1.UserRole.NUTRITIONIST, user_schema_1.UserRole.ADMIN),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_nutritional_plan_dto_1.CreateNutritionalPlanDto]),
    __metadata("design:returntype", Promise)
], NutritionController.prototype, "createPlan", null);
__decorate([
    (0, common_1.Put)('plans/:id'),
    (0, roles_decorator_1.Roles)(user_schema_1.UserRole.NUTRITIONIST, user_schema_1.UserRole.ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_nutritional_plan_dto_1.UpdateNutritionalPlanDto]),
    __metadata("design:returntype", Promise)
], NutritionController.prototype, "updatePlan", null);
__decorate([
    (0, common_1.Delete)('plans/:id'),
    (0, roles_decorator_1.Roles)(user_schema_1.UserRole.NUTRITIONIST, user_schema_1.UserRole.ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], NutritionController.prototype, "deletePlan", null);
__decorate([
    (0, common_1.Get)('treatments'),
    (0, public_decorator_1.Public)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], NutritionController.prototype, "getAllTreatments", null);
__decorate([
    (0, common_1.Get)('treatments/microgreen/:microgreenId'),
    (0, public_decorator_1.Public)(),
    __param(0, (0, common_1.Param)('microgreenId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], NutritionController.prototype, "getTreatmentsByMicrogreen", null);
__decorate([
    (0, common_1.Get)('treatments/:id'),
    (0, public_decorator_1.Public)(),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], NutritionController.prototype, "getTreatmentById", null);
__decorate([
    (0, common_1.Post)('treatments'),
    (0, roles_decorator_1.Roles)(user_schema_1.UserRole.NUTRITIONIST, user_schema_1.UserRole.ADMIN),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_treatment_dto_1.CreateTreatmentDto]),
    __metadata("design:returntype", Promise)
], NutritionController.prototype, "createTreatment", null);
__decorate([
    (0, common_1.Put)('treatments/:id'),
    (0, roles_decorator_1.Roles)(user_schema_1.UserRole.NUTRITIONIST, user_schema_1.UserRole.ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_treatment_dto_1.UpdateTreatmentDto]),
    __metadata("design:returntype", Promise)
], NutritionController.prototype, "updateTreatment", null);
__decorate([
    (0, common_1.Delete)('treatments/:id'),
    (0, roles_decorator_1.Roles)(user_schema_1.UserRole.NUTRITIONIST, user_schema_1.UserRole.ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], NutritionController.prototype, "deleteTreatment", null);
exports.NutritionController = NutritionController = __decorate([
    (0, common_1.Controller)('nutrition'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [nutrition_service_1.NutritionService])
], NutritionController);
//# sourceMappingURL=nutrition.controller.js.map