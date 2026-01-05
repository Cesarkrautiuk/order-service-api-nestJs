import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateTipoServicoDto } from './dto/create-tipo-servico.dto';
import { TipoServico } from './entities/tipo-servico.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class TipoServicoService {
  constructor(
    @InjectRepository(TipoServico)
    private readonly tipoServicoRepository: Repository<TipoServico>,
  ) {}
  async create(dto: CreateTipoServicoDto) {
    const existe = await this.tipoServicoRepository.findOne({
      where: { nome: dto.nome },
    });

    if (existe) {
      throw new BadRequestException(
        'Já existe um tipo de serviço com esse nome',
      );
    }

    const tipoServico = this.tipoServicoRepository.create(dto);
    return this.tipoServicoRepository.save(tipoServico);
  }

  async findAll() {
    return this.tipoServicoRepository.find({
      order: { nome: 'ASC' },
    });
  }
}
