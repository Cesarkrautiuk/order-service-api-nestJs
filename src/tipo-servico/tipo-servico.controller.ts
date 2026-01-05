import { Controller, Get, Post, Body } from '@nestjs/common';
import { TipoServicoService } from './tipo-servico.service';
import { CreateTipoServicoDto } from './dto/create-tipo-servico.dto';

@Controller('tipo-servico')
export class TipoServicoController {
  constructor(private readonly tipoServicoService: TipoServicoService) {}

  @Post()
  create(@Body() createTipoServicoDto: CreateTipoServicoDto) {
    return this.tipoServicoService.create(createTipoServicoDto);
  }

  @Get()
  findAll() {
    return this.tipoServicoService.findAll();
  }
}
