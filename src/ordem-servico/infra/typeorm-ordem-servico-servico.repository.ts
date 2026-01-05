import { Repository } from 'typeorm';
import { OrdemServicoServico } from '../entities/ordem-servico-servico.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { TipoServico } from 'src/tipo-servico/entities/tipo-servico.entity';
import { OrdemServicoServicoRepository } from '../domain/interfaces/ordem-servico-servico.repository';

export class TypeOrmOrdemServicoServicoRepository implements OrdemServicoServicoRepository {
  constructor(
    @InjectRepository(OrdemServicoServico)
    private readonly repo: Repository<OrdemServicoServico>,
  ) {}

  create(data: {
    tipoServico: TipoServico;
    quantidade: number;
    valorUnitario: number;
    valorTotal: number;
  }): OrdemServicoServico {
    return this.repo.create(data);
  }
}
