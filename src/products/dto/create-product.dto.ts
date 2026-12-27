import { IsInt, IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ example: 'Mechanical keyboard' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ example: 89.99, minimum: 0 })
  @IsNumber()
  @Min(0)
  price!: number;

  @ApiProperty({ example: 'A compact mechanical keyboard' })
  @IsString()
  @IsNotEmpty()
  description!: string;

  @ApiProperty({ example: 25, minimum: 0 })
  @IsInt()
  @Min(0)
  stock!: number;

  @ApiProperty({ example: 'Accessories' })
  @IsString()
  @IsNotEmpty()
  category!: string;
}
