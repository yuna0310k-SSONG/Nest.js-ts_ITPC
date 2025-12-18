import {
  IsString,
  IsInt,
  Min,
  Max,
  MinLength,
  MaxLength,
} from 'class-validator';

export class CreateGuestDto {
  @IsString()
  @MaxLength(255)
  name: string;

  @IsString()
  @MinLength(4)
  @MaxLength(255)
  password: string;

  @IsInt()
  @Min(0)
  @Max(150)
  age: number;
}
