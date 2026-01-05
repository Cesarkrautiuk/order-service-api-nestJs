import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ClienteTipo } from '../enum/cliente-tipo.enum';
import { OrdemServico } from 'src/ordem-servico/entities/ordem-servico.entity';
@Entity()
export class Cliente {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'enum',
    enum: ClienteTipo,
  })
  tipo: ClienteTipo;
  @Column()
  nome: string;

  @Column({ nullable: true })
  razaoSocial?: string;

  @Column({ nullable: true, unique: true })
  cpf?: string;

  @Column({ nullable: true, unique: true })
  cnpj?: string;

  @Column()
  email: string;

  @Column()
  telefone: string;

  @Column()
  endereco: string;

  @Column()
  numero: string;

  @Column()
  cidade: string;

  @Column()
  bairro: string;

  @Column()
  estado: string;

  @Column()
  cep: string;

  @OneToMany(() => OrdemServico, (ordemServico) => ordemServico.cliente)
  ordensServico: OrdemServico[];
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
