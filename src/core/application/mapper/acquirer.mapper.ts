// src/core/application/mapper/acquirer.mapper.ts

import { CreateAcquirerDto } from '../dto/acquirer-create.dto';
import { Acquirer } from 'src/core/domain/entities/acquirer.entity';

export class AcquirerMapper {
  static fromDto(dto: CreateAcquirerDto): Acquirer {
    return new Acquirer(
      null,
      dto.idEstablishment,
      dto.dni,
      dto.nameAcquirer,
      dto.lastname,
      dto.mail,
      dto.codePhone,
      dto.phone,
      dto.acquirerStructure ?? null,
      BigInt(Date.now()),
      null,
      dto.idUserCreate,
      null,
      dto.status,
    );
  }
}
