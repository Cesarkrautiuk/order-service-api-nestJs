import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsString,
  ValidateIf,
} from 'class-validator';
import { IsCep } from 'src/validators/is-cep.decorator';
import { ClienteTipo } from '../enum/cliente-tipo.enum';
import { IsCPF } from 'src/validators/is-cpf.decorator';
import { IsCnpj } from 'src/validators/is-cnpj.decorator';

export class CreateClienteDto {
  @IsEnum(ClienteTipo)
  tipo: ClienteTipo;

  @IsString()
  @IsNotEmpty()
  nome: string;

  @IsEmail()
  email: string;

  @IsString()
  telefone: string;

  @ValidateIf((o: { tipo?: ClienteTipo }) => o.tipo === ClienteTipo.PF)
  @IsCPF({ message: 'CPF inválido' })
  cpf?: string;

  @ValidateIf((o: { tipo?: ClienteTipo }) => o.tipo === ClienteTipo.PJ)
  @IsCnpj({ message: 'CNPJ inválido' })
  cnpj?: string;

  @ValidateIf((o: { tipo?: ClienteTipo }) => o.tipo === ClienteTipo.PJ)
  @IsString()
  @IsNotEmpty()
  razaoSocial?: string;

  @IsString()
  endereco: string;

  @IsString()
  numero: string;

  @IsString()
  bairro: string;

  @IsString()
  cidade: string;

  @IsString()
  estado: string;

  @IsCep({ message: 'CEP inválido' })
  cep: string;
}
