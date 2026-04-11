import { IsString, IsArray, IsOptional, IsDateString, IsNumber } from 'class-validator';

export class CreateNutritionalPlanDto {
  @IsString()
  userId: string;

  @IsString()
  nutritionistId: string;

  @IsString()
  title: string;

  @IsString()
  @IsOptional()
  description?: string;
  
  @IsString()
  @IsOptional()
  dateCreation?: string;

  @IsDateString()
  @IsOptional()
  startDate?: string;

  @IsDateString()
  @IsOptional()
  endDate?: string;

  @IsArray()
  @IsOptional()
  dailyMeals?: {
    day: number;
    breakfast: string[];
    lunch: string[];
    dinner: string[];
    snacks: string[];
    microgreens: string[];
  }[];

  @IsArray()
  @IsOptional()
  recommendations?: string[];

  @IsArray()
  @IsOptional()
  supplements?: string[];
}