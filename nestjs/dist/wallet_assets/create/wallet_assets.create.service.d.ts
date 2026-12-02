import { PrismaService } from '../../infra/prisma.service';
export interface IWalletAssetsCreateRequest {
    wallet_id: string;
    asset_id: string;
    shares: number;
}
export declare class WalletAssetsCreateService {
    private readonly prismaService;
    constructor(prismaService: PrismaService);
    execute({ wallet_id, asset_id, shares }: IWalletAssetsCreateRequest): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        wallet_id: string;
        asset_id: string;
        shares: number;
        version: number;
    }>;
}
