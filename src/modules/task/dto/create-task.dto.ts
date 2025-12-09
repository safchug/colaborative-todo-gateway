import { IsString, IsOptional, MinLength, MaxLength, IsArray } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateTaskDto {
  @ApiProperty({ example: 'Implement user authentication' })
  @IsString()
  @MinLength(1)
  @MaxLength(200)
  title: string;

  @ApiPropertyOptional({ example: 'Add JWT-based authentication to the API' })
  @IsString()
  @IsOptional()
  @MaxLength(2000)
  description?: string;

  @ApiProperty({ example: 'col-1' })
  @IsString()
  columnId: string;

  @ApiPropertyOptional({ example: ['user-1', 'user-2'] })
  @IsArray()
  @IsOptional()
  assignees?: string[];

  @ApiPropertyOptional({ example: ['feature', 'backend'] })
  @IsArray()
  @IsOptional()
  tags?: string[];

  @ApiPropertyOptional({ example: '2024-12-31' })
  @IsString()
  @IsOptional()
  dueDate?: string;
}
