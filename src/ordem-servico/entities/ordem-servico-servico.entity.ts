import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { TipoServico } from '../../tipo-servico/entities/tipo-servico.entity';
import { OrdemServico } from './ordem-servico.entity';

@Entity()
export class OrdemServicoServico {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => OrdemServico, (os) => os.servicos, {
    onDelete: 'CASCADE',
  })
  ordemServico: OrdemServico;

  @ManyToOne(() => TipoServico)
  tipoServico: TipoServico;

  @Column()
  quantidade: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  valorUnitario: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  valorTotal: number;
}
