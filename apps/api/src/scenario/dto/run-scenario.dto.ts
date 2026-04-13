import { IsString, IsOptional, IsObject } from 'class-validator';

export class RunScenarioDto {
  @IsString()
  scenario: string;

  @IsOptional()
  @IsObject()
  params?: Record<string, any>;
}
