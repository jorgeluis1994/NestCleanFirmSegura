import { Controller, Post, Body, Inject } from '@nestjs/common';
import { CreateDocumentCommand } from 'src/core/application/port/inbound/document-service.port';
import { CreateAcquirerDto } from 'src/core/application/dto/acquirer-create.dto';

@Controller('documents')
export class DocumentController {

  constructor(@Inject('CreateDocumentCommand') private readonly createDocumentUseCase: CreateDocumentCommand) { }


  @Post()
  async create(@Body() documentDto: CreateAcquirerDto) {
    return await this.createDocumentUseCase.execute(documentDto);
  }


}
