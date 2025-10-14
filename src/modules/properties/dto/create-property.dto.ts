import { IsMongoId, IsNumber, IsOptional, IsString, IsArray, Min } from 'class-validator';
export class CreatePropertyDto {
  @IsString() title: string;
  @IsOptional() @IsString() description?: string;
  @IsMongoId() vendorId: string;
  @IsOptional() @IsString() address?: string;
  @IsNumber() @Min(0) price: number;
  @IsOptional() @IsArray() images?: string[];
}
