import { Module } from '@nestjs/common';
import { TipoServicoService } from './tipo-servico.service';
import { TipoServicoController } from './tipo-servico.controller';
import { TipoServico } from './entities/tipo-servico.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([TipoServico])],
  exports: [TypeOrmModule], //
  controllers: [TipoServicoController],
  providers: [TipoServicoService],
})
export class TipoServicoModule {}
