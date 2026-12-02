import { WalletAssetsCreateService } from './wallet_assets.create.service';
export declare class WalletAssetsCreateController {
    private readonly walletAssetsCreateService;
    constructor(walletAssetsCreateService: WalletAssetsCreateService);
    create(wallet_id: string, body: {
        asset_id: string;
        shares: number;
    }): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        wallet_id: string;
        asset_id: string;
        shares: number;
        version: number;
    }>;
}
