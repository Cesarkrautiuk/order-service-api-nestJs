import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateTipoServicoDto {
  @IsString()
  nome: string;

  @IsOptional()
  @IsString()
  descricao?: string;

  @IsNumber()
  preco: number;
}
