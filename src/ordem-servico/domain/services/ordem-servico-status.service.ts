import { BadRequestException } from '@nestjs/common';
import { OrdemServicoStatus } from 'src/ordem-servico/enums/ordem-servico-status.enum';

export class OrdemServicoStatusService {
  private readonly regras: Record<OrdemServicoStatus, OrdemServicoStatus[]> = {
    [OrdemServicoStatus.ABERTA]: [
      OrdemServicoStatus.EM_ANDAMENTO,
      OrdemServicoStatus.CANCELADA,
    ],
    [OrdemServicoStatus.EM_ANDAMENTO]: [OrdemServicoStatus.FINALIZADA],
    [OrdemServicoStatus.FINALIZADA]: [],
    [OrdemServicoStatus.CANCELADA]: [],
  };
  validarTransicao(atual: OrdemServicoStatus, novo: OrdemServicoStatus) {
    if (!this.regras[atual].includes(novo)) {
      throw new BadRequestException(
        `Transição inválida de ${atual} para ${novo}`,
      );
    }
  }
}
