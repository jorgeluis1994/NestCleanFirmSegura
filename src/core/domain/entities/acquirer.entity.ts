export class Acquirer {
  constructor(
     public readonly idAcquirer: number | null,
    public readonly idEstablishment: bigint,
    public readonly dni: string,
    public readonly nameAcquirer: string,
    public readonly lastname: string,
    public readonly mail: string,
    public readonly codePhone: string,
    public readonly phone: string,
    public readonly acquirerStructure: string | null,
    public readonly creationDate: bigint,
    public readonly modificationDate: bigint | null,
    public readonly idUserCreate: bigint,
    public readonly idUserModify: bigint | null,
    public readonly status: string,
  ) {}

  
}
