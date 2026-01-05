import { Controller, Post, Body } from '@nestjs/common';
import { ClienteService } from './cliente.service';
import { Cliente } from './entities/cliente.entity';
import { CreateClienteDto } from './dto/CreateClienteDto';

@Controller('cliente')
export class ClienteController {
  constructor(private readonly clienteService: ClienteService) {}
  @Post()
  create(@Body() dto: CreateClienteDto): Promise<Cliente> {
    return this.clienteService.create(dto);
  }
}
