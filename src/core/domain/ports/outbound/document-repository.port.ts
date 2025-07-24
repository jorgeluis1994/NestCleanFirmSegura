export interface DocumentRepositoryPort {
    saveDocument(document: any): Promise<void>;
}