import { Injectable } from '@nestjs/common';
import { DataSource, QueryRunner } from 'typeorm';
import { UnitOfWorkPort } from 'src/core/application/port/outbound/unit-of-work.port';
import { AcquirerRepositoryPort } from 'src/core/domain/ports/outbound/acquirer-repository.port';
import { AcquirerRepository } from 'src/infraestructure/repositories/acquirer.repository';
import { AcquirerEntity } from 'src/infraestructure/entities/acquirer.entity';

@Injectable()
export class UnitOfWorkImpl implements UnitOfWorkPort {
  private queryRunner: QueryRunner;
  private acquirerRepository: AcquirerRepositoryPort;

  constructor(private readonly dataSource: DataSource) {
    // No creamos el queryRunner aquí, se crea en start()
  }

  async start(): Promise<void> {
    this.queryRunner = this.dataSource.createQueryRunner();
    await this.queryRunner.connect();
    await this.queryRunner.startTransaction();

    // Crear repositorio con el manager del queryRunner
    const repo = this.queryRunner.manager.getRepository(AcquirerEntity);
    this.acquirerRepository = new AcquirerRepository(repo, this.queryRunner.manager);
  }

  async commit(): Promise<void> {
    try {
      await this.queryRunner.commitTransaction();
    } finally {
      await this.queryRunner.release();
    }
  }

  async rollback(): Promise<void> {
    try {
      await this.queryRunner.rollbackTransaction();
    } finally {
      await this.queryRunner.release();
    }
  }

  getAcquirerRepository(): AcquirerRepositoryPort {
    return this.acquirerRepository;
  }
}
