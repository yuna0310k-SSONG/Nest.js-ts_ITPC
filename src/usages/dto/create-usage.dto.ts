import { IsInt, Min } from 'class-validator';

export class CreateUsageDto {
  @IsInt()
  @Min(1)
  computerId: number;

  @IsInt()
  @Min(1)
  guestId: number;
}
