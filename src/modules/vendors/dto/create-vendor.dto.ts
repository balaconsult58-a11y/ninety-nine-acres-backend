import { IsString, IsOptional, IsEmail } from 'class-validator';
export class CreateVendorDto {
  @IsString() name: string;
  @IsOptional() @IsEmail() contactEmail?: string;
  @IsOptional() @IsString() phone?: string;
  @IsOptional() @IsString() address?: string;
}
