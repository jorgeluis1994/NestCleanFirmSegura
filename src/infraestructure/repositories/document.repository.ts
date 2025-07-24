import { DocumentRepositoryPort } from "src/core/domain/ports/outbound/document-repository.port";

export class DocumentRepository implements DocumentRepositoryPort {
    
    saveDocument(document: any): Promise<any> {
        throw new Error("Method not implemented.");
    }


}