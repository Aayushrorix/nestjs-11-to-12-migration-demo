import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString, Length } from 'class-validator';

export class CreateTaskDto {
  @ApiProperty() @IsString() @Length(1, 120) title!: string;
}

export class UpdateTaskDto {
  @ApiPropertyOptional() @IsOptional() @IsBoolean() done?: boolean;
}
