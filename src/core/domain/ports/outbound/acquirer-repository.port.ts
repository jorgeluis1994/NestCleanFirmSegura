import { Acquirer } from "../../entities/acquirer.entity";

export interface AcquirerRepositoryPort {

    findById(id: number): Promise<Acquirer | null>;

    findByEstablishmentId(idEstablishment: bigint): Promise<Acquirer | null>;
    
    findByDni(dni: string): Promise<Acquirer | null>;

    findByName(name: string): Promise<Acquirer | null>;

    save(acquirer: Acquirer): Promise<Acquirer>;

}