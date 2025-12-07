import ClassValidatorTools from "@/utils/third-party-tools/class-validator.tools";
import { IsBoolean } from "class-validator";

const { IsNotEmpty, IsString, IsOptional, IsInt } = ClassValidatorTools;

export class MenuCreateDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  path: string;

  @IsOptional()
  @IsString()
  component?: string;

  @IsOptional()
  @IsString()
  icon?: string;

  @IsOptional()
  @IsInt()
  sortOrder?: number;

  @IsOptional()
  @IsInt()
  parentId?: number;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
