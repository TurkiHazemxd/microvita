// src/chat/dto/update-conversation.dto.ts
import { IsString, IsOptional } from 'class-validator';

export class UpdateConversationDto {
  @IsString()
  @IsOptional()
  titre?: string;
}