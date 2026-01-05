import { TipoServico } from 'src/tipo-servico/entities/tipo-servico.entity';

export interface TipoServicoRepository {
  findById(id: number): Promise<TipoServico | null>;
}
