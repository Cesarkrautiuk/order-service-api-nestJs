import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TipoServico } from 'src/tipo-servico/entities/tipo-servico.entity';
import { Repository } from 'typeorm';
import { TipoServicoRepository } from '../domain/interfaces/tipo-servico.repository';

@Injectable()
export class TypeOrmTipoServicoRepository implements TipoServicoRepository {
  constructor(
    @InjectRepository(TipoServico)
    private readonly repo: Repository<TipoServico>,
  ) {}

  findById(id: number) {
    return this.repo.findOneBy({ id });
  }
}
