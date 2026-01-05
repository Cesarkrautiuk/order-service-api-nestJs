import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClienteTipo } from './enum/cliente-tipo.enum';
import { Cliente } from './entities/cliente.entity';
import { CreateClienteDto } from './dto/CreateClienteDto';

@Injectable()
export class ClienteService {
  constructor(
    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,
  ) {}

  async create(dto: CreateClienteDto): Promise<Cliente> {
    if (dto.tipo === ClienteTipo.PF) {
      await this.checkCpf(dto.cpf!);
    }
    if (dto.tipo === ClienteTipo.PJ) {
      await this.checkCnpj(dto.cnpj!);
    }
    const cliente = this.clienteRepository.create(dto);
    return this.clienteRepository.save(cliente);
  }

  private async checkCpf(cpf: string) {
    const exists = await this.clienteRepository.findOne({ where: { cpf } });
    if (exists) {
      throw new BadRequestException('CPF já cadastrado');
    }
  }

  private async checkCnpj(cnpj: string) {
    const exists = await this.clienteRepository.findOne({ where: { cnpj } });
    if (exists) {
      throw new BadRequestException('CNPJ já cadastrado');
    }
  }
}
