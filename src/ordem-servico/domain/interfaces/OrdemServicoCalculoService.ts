import { OrdemServicoServico } from 'src/ordem-servico/entities/ordem-servico-servico.entity';

export interface ResultadoCalculoOS {
  valorTotalOS: number;
  itens: OrdemServicoServico[];
}
export interface OrdemServicoCalculoService {
  calcular(
    servicos: {
      tipoServicoId: number;
      quantidade: number;
    }[],
  ): Promise<ResultadoCalculoOS>;
}
