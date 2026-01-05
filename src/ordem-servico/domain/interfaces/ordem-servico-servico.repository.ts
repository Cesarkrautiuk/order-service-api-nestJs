import { OrdemServicoServico } from 'src/ordem-servico/entities/ordem-servico-servico.entity';
import { TipoServico } from 'src/tipo-servico/entities/tipo-servico.entity';

export interface OrdemServicoServicoRepository {
  create(data: {
    tipoServico: TipoServico;
    quantidade: number;
    valorUnitario: number;
    valorTotal: number;
  }): OrdemServicoServico;
}
