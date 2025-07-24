export class CreateAcquirerDto {
  idEstablishment: bigint;        // id_establishment
  dni: string;                   // dni
  nameAcquirer: string;          // name_acquirer
  lastname: string;              // lastname
  mail: string;                  // mail
  codePhone: string;             // code_phone
  phone: string;                 // phone
  acquirerStructure?: string;   // acquirer_structure (opcional)
  creationDate: bigint;          // creation_date (timestamp o epoch)
  modificationDate?: bigint;     // modification_date (opcional)
  idUserCreate: bigint;          // id_user_create
  idUserModify?: bigint;         // id_user_modify (opcional)
  status: string;                // status (por ejemplo, 'A' o 'I')
}
