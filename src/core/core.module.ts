import { forwardRef, Module } from '@nestjs/common';
import { CreateDocumentCommandImp } from './application/use-cases/create-document.use-case.impl';
import { InfraestructureModule } from 'src/infraestructure/infraestructure.module';
import { UnitOfWorkImpl } from 'src/infraestructure/persistence/unit-of-work.impl';

@Module({
  imports: [forwardRef(() => InfraestructureModule)],
  providers: [
    {
      provide: 'CreateDocumentCommand',      // Token para la interfaz
      useClass: CreateDocumentCommandImp,   // Clase que implementa la interfaz
    },
    {
      provide: 'UnitOfWork',
      useClass: UnitOfWorkImpl,
    },
  ],
  exports: ['CreateDocumentCommand'],
})
export class CoreModule {}

