import { IsEmail, IsString, MinLength, IsOptional, IsArray } from 'class-validator';
export class CreateUserDto {
  @IsEmail() email: string;
  @IsString() name: string;
  @IsString() @MinLength(6) password: string;
  @IsArray() @IsOptional() roles?: string[];
}
