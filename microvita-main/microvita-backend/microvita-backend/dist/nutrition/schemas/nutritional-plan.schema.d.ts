import { Document, Types } from 'mongoose';
export type NutritionalPlanDocument = NutritionalPlan & Document;
export declare class NutritionalPlan {
    id: string;
    userId: Types.ObjectId;
    nutritionistId: Types.ObjectId;
    title: string;
    description: string;
    dateCreation: Date;
    startDate: Date;
    endDate: Date;
    dailyMeals: {
        day: number;
        breakfast: string[];
        lunch: string[];
        dinner: string[];
        snacks: string[];
        microgreens: string[];
    }[];
    recommendations: string[];
    supplements: string[];
    status: string;
    progress: number;
}
export declare const NutritionalPlanSchema: import("mongoose").Schema<NutritionalPlan, import("mongoose").Model<NutritionalPlan, any, any, any, Document<unknown, any, NutritionalPlan, any, {}> & NutritionalPlan & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, NutritionalPlan, Document<unknown, {}, import("mongoose").FlatRecord<NutritionalPlan>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<NutritionalPlan> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
