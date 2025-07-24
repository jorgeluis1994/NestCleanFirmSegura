import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ name: 'acquirer', schema: 'public' })
export class AcquirerEntity {
  @PrimaryGeneratedColumn({ name: 'id_acquirer' })
  idAcquirer: number;

  @Column({ name: 'id_establishment', type: 'bigint' })
  idEstablishment: number;

  @Column({ name: 'dni', type: 'varchar', length: 1000 })
  dni: string;

  @Column({ name: 'name_acquirer', type: 'varchar', length: 1000 })
  nameAcquirer: string;

  @Column({ name: 'lastname', type: 'varchar', length: 1000 })
  lastname: string;

  @Column({ name: 'mail', type: 'varchar', length: 1000 })
  mail: string;

  @Column({ name: 'code_phone', type: 'varchar', length: 100 })
  codePhone: string;

  @Column({ name: 'phone', type: 'varchar', length: 100 })
  phone: string;

  @Column({ name: 'acquirer_structure', type: 'varchar', length: 10000, nullable: true })
  acquirerStructure?: string;

  @Column({ name: 'creation_date', type: 'bigint' })
  creationDate: number;

  @Column({ name: 'modification_date', type: 'bigint', nullable: true })
  modificationDate?: number;

  @Column({ name: 'id_user_create', type: 'bigint' })
  idUserCreate: number;

  @Column({ name: 'id_user_modify', type: 'bigint', nullable: true })
  idUserModify?: number;

  @Column({ name: 'status', type: 'varchar', length: 1 })
  status: string;
}
