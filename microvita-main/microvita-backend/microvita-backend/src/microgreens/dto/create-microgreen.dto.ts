import { IsString, IsArray, IsOptional } from 'class-validator';

export class CreateMicrogreenDto {
  @IsString()
  nom: string;

  @IsString()
  @IsOptional()
  image?: string;

  @IsArray()
  @IsOptional()
  additionalImages?: string[];

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  gout?: string;

  @IsArray()
  @IsOptional()
  bienfaits?: string[];
}