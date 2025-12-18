import { IsString, IsInt, Min, Max, MaxLength } from 'class-validator';

export class CreateStaffDto {
  @IsString()
  @MaxLength(255)
  name: string;

  @IsInt()
  @Min(1900)
  @Max(new Date().getFullYear()) // 현재 연도까지만 허용
  hireYear: number;
}
