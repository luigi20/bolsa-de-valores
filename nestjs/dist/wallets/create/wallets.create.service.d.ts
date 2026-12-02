import { PrismaService } from '../../infra/prisma.service';
export interface IWalletCreateRequest {
    id: string;
}
export declare class WalletsCreateService {
    private readonly prismaService;
    constructor(prismaService: PrismaService);
    execute({ id }: IWalletCreateRequest): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
    }>;
}
