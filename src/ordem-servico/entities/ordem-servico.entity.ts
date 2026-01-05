import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { OrdemServicoServico } from './ordem-servico-servico.entity';
import { Cliente } from 'src/cliente/entities/cliente.entity';
import { OrdemServicoStatus } from '../enums/ordem-servico-status.enum';
@Entity()
export class OrdemServico {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  descricao: string;

  @Column({
    type: 'enum',
    enum: OrdemServicoStatus,
    default: OrdemServicoStatus.ABERTA,
  })
  status: OrdemServicoStatus;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  valorTotal: number;
  @OneToMany(() => OrdemServicoServico, (oss) => oss.ordemServico, {
    cascade: true,
  })
  servicos: OrdemServicoServico[];
  @ManyToOne(() => Cliente, (cliente) => cliente.ordensServico, {
    nullable: false,
  })
  cliente: Cliente;
}
