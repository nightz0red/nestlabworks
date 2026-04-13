import { IsString, IsInt, IsOptional, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateCatDto {
  @IsString()
  name: string;

  @IsInt()
  @Type(() => Number)
  @Min(0)
  @Max(50)
  age: number;

  @IsString()
  breed: string;

  @IsOptional()
  @IsString()
  color?: string;
}
