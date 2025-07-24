import { AcquirerRepositoryPort } from "src/core/domain/ports/outbound/acquirer-repository.port";

export interface UnitOfWorkPort {

  start(): Promise<void>;
  commit(): Promise<void>;
  rollback(): Promise<void>;

  getAcquirerRepository(): AcquirerRepositoryPort;
  
}
