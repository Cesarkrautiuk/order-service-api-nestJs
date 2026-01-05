import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ORDEM_SERVICO_TOKENS } from '../interfaces/tokens';
import type { OrdemServicoServico } from 'src/ordem-servico/entities/ordem-servico-servico.entity';
import type { TipoServicoRepository } from '../interfaces/tipo-servico.repository';
import type { OrdemServicoServicoRepository } from '../interfaces/ordem-servico-servico.repository';
interface ResultadoCalculoOS {
  valorTotalOS: number;
  itens: OrdemServicoServico[];
}

@Injectable()
export class OrdemServicoCalculoService {
  constructor(
    @Inject(ORDEM_SERVICO_TOKENS.TipoServicoRepository)
    private readonly tipoServicoRepository: TipoServicoRepository,

    @Inject(ORDEM_SERVICO_TOKENS.OrdemServicoServicoRepository)
    private readonly ordemServicoServicoRepository: OrdemServicoServicoRepository,
  ) {}

  async calcular(
    servicosDto: {
      tipoServicoId: number;
      quantidade: number;
    }[],
  ): Promise<ResultadoCalculoOS> {
    let valorTotalOS = 0;
    const itens: OrdemServicoServico[] = [];

    for (const item of servicosDto) {
      const tipoServico = await this.tipoServicoRepository.findById(
        item.tipoServicoId,
      );

      if (!tipoServico) {
        throw new NotFoundException(
          `Tipo de serviço ${item.tipoServicoId} não encontrado`,
        );
      }

      const valorUnitario = Number(tipoServico.preco);
      const valorTotal = valorUnitario * item.quantidade;

      valorTotalOS += valorTotal;

      itens.push(
        this.ordemServicoServicoRepository.create({
          tipoServico,
          quantidade: item.quantidade,
          valorUnitario,
          valorTotal,
        }),
      );
    }

    return {
      valorTotalOS,
      itens,
    };
  }
}
