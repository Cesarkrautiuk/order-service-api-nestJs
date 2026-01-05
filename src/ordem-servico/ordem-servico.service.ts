import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrdemServicoDto } from './dto/create-ordem-servico.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { OrdemServico } from './entities/ordem-servico.entity';
import { Repository } from 'typeorm';
import { Cliente } from 'src/cliente/entities/cliente.entity';
import { ORDEM_SERVICO_TOKENS } from './domain/interfaces/tokens';
import type { OrdemServicoCalculoService } from './domain/interfaces/OrdemServicoCalculoService';
import { UpdateOrdemServicoDto } from './dto/update-ordem-servico.dto';
import { OrdemServicoStatus } from './enums/ordem-servico-status.enum';
import { OrdemServicoStatusService } from './domain/services/ordem-servico-status.service';

@Injectable()
export class OrdemServicoService {
  constructor(
    @InjectRepository(OrdemServico)
    private readonly ordemServicoRepository: Repository<OrdemServico>,

    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,

    @Inject(ORDEM_SERVICO_TOKENS.OrdemServicoCalculoService)
    private readonly calculoService: OrdemServicoCalculoService,
    private readonly statusService: OrdemServicoStatusService,
  ) {}

  async create(dto: CreateOrdemServicoDto): Promise<OrdemServico> {
    const cliente = await this.clienteRepository.findOne({
      where: { id: dto.clienteId },
    });

    if (!cliente) {
      throw new NotFoundException('Cliente não encontrado');
    }

    const { valorTotalOS, itens } = await this.calculoService.calcular(
      dto.servicos,
    );

    const os = this.ordemServicoRepository.create({
      descricao: dto.descricao,
      cliente,
      servicos: itens,
      valorTotal: valorTotalOS,
    });

    return this.ordemServicoRepository.save(os);
  }

  async update(id: number, dto: UpdateOrdemServicoDto) {
    const os = await this.ordemServicoRepository.findOne({
      where: { id },
      relations: ['servicos'],
    });

    if (!os) {
      throw new NotFoundException('Ordem de serviço não encontrada');
    }

    if (dto.descricao) {
      os.descricao = dto.descricao;
    }

    if (dto.servicos) {
      const { itens, valorTotalOS } = await this.calculoService.calcular(
        dto.servicos,
      );

      os.servicos = itens;
      os.valorTotal = valorTotalOS;
    }
    return this.ordemServicoRepository.save(os);
  }

  async atualizarStatus(id: number, novoStatus: OrdemServicoStatus) {
    const os = await this.ordemServicoRepository.findOneBy({ id });

    if (!os) {
      throw new NotFoundException('OS não encontrada');
    }

    this.statusService.validarTransicao(os.status, novoStatus);

    os.status = novoStatus;

    return this.ordemServicoRepository.save(os);
  }
}
