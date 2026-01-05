import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ClienteModule } from './cliente/cliente.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TipoServicoModule } from './tipo-servico/tipo-servico.module';
import { OrdemServicoModule } from './ordem-servico/ordem-servico.module';

@Module({
  imports: [
    ClienteModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '123456',
      database: 'teste',
      synchronize: true,
      autoLoadEntities: true,
    }),
    TipoServicoModule,
    OrdemServicoModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
