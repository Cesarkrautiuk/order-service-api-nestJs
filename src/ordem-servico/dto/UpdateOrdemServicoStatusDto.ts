import { IsEnum, IsNotEmpty } from 'class-validator';
import { OrdemServicoStatus } from '../enums/ordem-servico-status.enum';

export class UpdateOrdemServicoStatusDto {
  @IsNotEmpty()
  @IsEnum(OrdemServicoStatus, {
    message:
      'Status inválido. Valores permitidos: ABERTA, EM_ANDAMENTO, FINALIZADA, CANCELADA',
  })
  status: OrdemServicoStatus;
}
