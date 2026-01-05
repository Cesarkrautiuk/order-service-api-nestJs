import { IsInt, Min } from 'class-validator';

export class CreateOrdemServicoServicoDto {
  @IsInt()
  tipoServicoId: number;

  @IsInt()
  @Min(1)
  quantidade: number;
}
