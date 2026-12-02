import { PrismaService } from '../../infra/prisma.service';
export interface IAssetCreateRequest {
    id: string;
    symbol: string;
    price: number;
}
export declare class AssetsCreateService {
    private readonly prismaService;
    constructor(prismaService: PrismaService);
    execute({ id, symbol, price }: IAssetCreateRequest): Promise<{
        symbol: string;
        id: string;
        price: number;
        created_at: Date;
        updated_at: Date;
    }>;
}
