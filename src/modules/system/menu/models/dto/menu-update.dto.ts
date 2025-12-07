import ClassValidatorTools from "@/utils/third-party-tools/class-validator.tools";
import { IsBoolean, IsInt, IsOptional, IsString } from "class-validator";

const { IsNotEmpty } = ClassValidatorTools;

export class MenuUpdateDto {
  @IsNotEmpty()
  @IsInt()
  id: number;

  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  path?: string;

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
