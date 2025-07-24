import { CreateAcquirerDto } from "../../dto/acquirer-create.dto";
import { DocumentDto } from "../../dto/document-create.dto";

export interface CreateDocumentCommand {

    execute(DocumentDto:CreateAcquirerDto): Promise<CreateAcquirerDto>;

}