import {
  IsArray,
  IsInt,
  IsNotEmpty,
  IsString,
  ValidateNested,
} from 'class-validator';
import { CreateOrdemServicoServicoDto } from './create-ordem-servico-servico.dto';
import { Type } from 'class-transformer';

export class CreateOrdemServicoDto {
  @IsString()
  descricao: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateOrdemServicoServicoDto)
  servicos: CreateOrdemServicoServicoDto[];
  @IsNotEmpty()
  @IsInt()
  clienteId: number;
}
