import { PrismaService } from '../../infra/prisma.service';
export declare class WalletAssetsGetAllService {
    private readonly prismaService;
    constructor(prismaService: PrismaService);
    execute(wallet_id: string): Promise<({
        asset: {
            symbol: string;
            id: string;
            price: number;
        };
    } & {
        id: string;
        created_at: Date;
        updated_at: Date;
        wallet_id: string;
        asset_id: string;
        shares: number;
        version: number;
    })[]>;
}
