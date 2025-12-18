import { IsString, IsOptional, IsInt, IsIn, MaxLength } from 'class-validator';

export class CreateComputerDto {
  @IsString()
  @MaxLength(200)
  spec: string;

  @IsOptional()
  @IsInt()
  price?: number | null;

  @IsString()
  @IsIn(['양호', '고장', '수리중'])
  status: '양호' | '고장' | '수리중';
}
