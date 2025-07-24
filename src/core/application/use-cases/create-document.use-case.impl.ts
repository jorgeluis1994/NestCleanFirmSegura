import { Inject } from "@nestjs/common";
import { CreateDocumentCommand } from "../port/inbound/document-service.port";
import { UnitOfWorkPort } from "../port/outbound/unit-of-work.port";
import { DocumentDto } from "../dto/document-create.dto";
import { CreateAcquirerDto } from "../dto/acquirer-create.dto";
import { AcquirerMapper } from "../mapper/acquirer.mapper";

export class CreateDocumentCommandImp implements CreateDocumentCommand {


    constructor(
        @Inject('UnitOfWork') private readonly unitOfWork: UnitOfWorkPort,
    ) { }


    async execute(documentDto: CreateAcquirerDto): Promise<CreateAcquirerDto> {

        await this.unitOfWork.start();

        try {

            const acquirerRepo = this.unitOfWork.getAcquirerRepository();

            const acquirer = AcquirerMapper.fromDto(documentDto); // ✅ Mapeo correcto

            const saved = await acquirerRepo.save(acquirer); // ✅ Ya es tipo Acquirer

            await this.unitOfWork.commit();

            // Si quieres retornar el mismo DTO, puedes mapear de nuevo:
            return documentDto;

           

        } catch (error) {
            await this.unitOfWork.rollback();
            throw error;
        }
    }


}
