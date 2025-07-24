import { Injectable, Logger } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Acquirer } from "src/core/domain/entities/acquirer.entity";
import { AcquirerRepositoryPort } from "src/core/domain/ports/outbound/acquirer-repository.port";
import { AcquirerEntity } from "../entities/acquirer.entity";
import { EntityManager, Repository } from "typeorm";


@Injectable()
export class AcquirerRepository implements AcquirerRepositoryPort {

    private readonly logger = new Logger(AcquirerRepository.name);

    private readonly repository: Repository<AcquirerEntity>;

    constructor(
        @InjectRepository(AcquirerEntity)
        private readonly repo: Repository<AcquirerEntity>,
        private readonly entityManager: EntityManager

    ) {

        this.repository = this.entityManager.getRepository(AcquirerEntity);
    }


    findById(id: number): Promise<Acquirer | null> {
        throw new Error("Method not implemented.");
    }

    findByEstablishmentId(idEstablishment: bigint): Promise<Acquirer | null> {
        throw new Error("Method not implemented.");
    }

    findByDni(dni: string): Promise<Acquirer | null> {
        throw new Error("Method not implemented.");
    }

    findByName(name: string): Promise<Acquirer | null> {
        throw new Error("Method not implemented.");
    }

    async save(acquirer: Acquirer): Promise<Acquirer> {
        try {
            this.logger.log(`Start mapping Acquirer model to AcquirerEntity for DNI: ${acquirer.dni}`);

            const entity = new AcquirerEntity();
            entity.idEstablishment = Number(acquirer.idEstablishment);
            entity.dni = acquirer.dni;
            entity.nameAcquirer = acquirer.nameAcquirer;
            entity.lastname = acquirer.lastname;
            entity.mail = acquirer.mail;
            entity.codePhone = acquirer.codePhone;
            entity.phone = acquirer.phone;
            entity.acquirerStructure = acquirer.acquirerStructure ?? undefined;
            entity.creationDate = Number(acquirer.creationDate);
            entity.modificationDate = acquirer.modificationDate ? Number(acquirer.modificationDate) : undefined;
            entity.idUserCreate = Number(acquirer.idUserCreate);
            entity.idUserModify = acquirer.idUserModify ? Number(acquirer.idUserModify) : undefined;
            entity.status = acquirer.status;

            this.logger.log(`Attempting to save AcquirerEntity to database for DNI: ${entity.dni}`);

            const saved = await this.repository.save(entity);

            this.logger.debug(`Successfully saved Acquirer with ID: ${saved.idAcquirer} and DNI: ${saved.dni}`);

            return acquirer;
        } catch (error) {
            this.logger.error(`Error occurred while saving Acquirer with DNI: ${acquirer.dni}`, error.stack);
            throw error;
        }
    }




}