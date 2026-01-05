import {
  Body,
  Controller,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { OrdemServicoService } from './ordem-servico.service';
import { CreateOrdemServicoDto } from './dto/create-ordem-servico.dto';
import { UpdateOrdemServicoDto } from './dto/update-ordem-servico.dto';
import { OrdemServico } from './entities/ordem-servico.entity';
import { UpdateOrdemServicoStatusDto } from './dto/UpdateOrdemServicoStatusDto';

@Controller('ordem-servico')
export class OrdemServicoController {
  constructor(private readonly ordemServicoService: OrdemServicoService) {}

  @Post()
  create(@Body() createOrdemServicoDto: CreateOrdemServicoDto) {
    return this.ordemServicoService.create(createOrdemServicoDto);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateOrdemServicoDto,
  ): Promise<OrdemServico> {
    return this.ordemServicoService.update(id, dto);
  }
  @Patch(':id/status')
  atualizarStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateOrdemServicoStatusDto,
  ) {
    return this.ordemServicoService.atualizarStatus(id, dto.status);
  }
}
