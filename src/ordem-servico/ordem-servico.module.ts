import { Module } from '@nestjs/common';
import { OrdemServicoService } from './ordem-servico.service';
import { OrdemServicoController } from './ordem-servico.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdemServico } from './entities/ordem-servico.entity';
import { OrdemServicoServico } from './entities/ordem-servico-servico.entity';
import { TipoServicoModule } from 'src/tipo-servico/tipo-servico.module';
import { ClienteModule } from 'src/cliente/cliente.module';
import { ORDEM_SERVICO_TOKENS } from './domain/interfaces/tokens';
import { TypeOrmTipoServicoRepository } from './infra/typeorm-tipo-servico.repository';
import { TypeOrmOrdemServicoServicoRepository } from './infra/typeorm-ordem-servico-servico.repository';
import { OrdemServicoCalculoService } from './domain/services/ordem-servico-calculo.service';
import { OrdemServicoStatusService } from './domain/services/ordem-servico-status.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([OrdemServico, OrdemServicoServico]),
    TipoServicoModule,
    ClienteModule,
  ],
  controllers: [OrdemServicoController],
  providers: [
    OrdemServicoService,
    OrdemServicoStatusService,
    {
      provide: ORDEM_SERVICO_TOKENS.OrdemServicoCalculoService,
      useClass: OrdemServicoCalculoService,
    },

    {
      provide: ORDEM_SERVICO_TOKENS.TipoServicoRepository,
      useClass: TypeOrmTipoServicoRepository,
    },
    {
      provide: ORDEM_SERVICO_TOKENS.OrdemServicoServicoRepository,
      useClass: TypeOrmOrdemServicoServicoRepository,
    },
  ],
})
export class OrdemServicoModule {}
