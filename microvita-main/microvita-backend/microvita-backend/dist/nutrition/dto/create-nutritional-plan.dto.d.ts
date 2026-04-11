export declare class CreateNutritionalPlanDto {
    userId: string;
    nutritionistId: string;
    title: string;
    description?: string;
    dateCreation?: string;
    startDate?: string;
    endDate?: string;
    dailyMeals?: {
        day: number;
        breakfast: string[];
        lunch: string[];
        dinner: string[];
        snacks: string[];
        microgreens: string[];
    }[];
    recommendations?: string[];
    supplements?: string[];
}
