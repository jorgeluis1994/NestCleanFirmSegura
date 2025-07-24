import { Module, Logger, forwardRef } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AcquirerEntity } from './entities/acquirer.entity';
import { AcquirerRepository } from './repositories/acquirer.repository';
import { DocumentController } from './http-server/api/restcontrollers/acquirer.controller';
import { CoreModule } from 'src/core/core.module';



@Module({
    imports: [
        forwardRef(() => CoreModule),
        ConfigModule.forRoot({
            envFilePath: '.env.development',
            isGlobal: true,
        }),

        TypeOrmModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => {
                const logger = new Logger('InfraestructureModule');

                const host = configService.get<string>('DB_HOST');
                const port = configService.get<number>('DB_PORT');
                const username = configService.get<string>('DB_USER');
                const password = configService.get<string>('DB_PASSWORD');
                const database = configService.get<string>('DB_NAME');

                // Validar variables de entorno
                if (!host || !port || !username || !password || !database) {
                    throw new Error('Faltan variables de entorno para la conexión a la base de datos');
                }

                logger.debug(`Conectando a DB en ${host}:${port} con usuario ${username}`);

                return {
                    type: 'postgres',
                    host,
                    port,
                    username,
                    password,
                    database,
                    entities: [__dirname + '/entities/*.entity{.ts,.js}'],
                    synchronize: true,
                    logging: true
                };
            },
        }),

        // Registrar aquí tus repositorios/entidades para inyectar
        TypeOrmModule.forFeature([
            AcquirerEntity,
        ]),
    ],
    providers: [
        {
            provide: 'AcquirerRepository',
            useClass: AcquirerRepository,
        }
    ],
    exports: [TypeOrmModule, 'AcquirerRepository'], // Exportar para usar en otros módulos
    controllers: [DocumentController]

})
export class InfraestructureModule { }
