import { PrismaService } from '../../infra/prisma.service';
export declare class AssetsGetAllService {
    private readonly prismaService;
    constructor(prismaService: PrismaService);
    execute(): Promise<{
        symbol: string;
        id: string;
        price: number;
        created_at: Date;
        updated_at: Date;
    }[]>;
}
