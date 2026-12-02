import { WalletAssetsGetAllService } from './wallet_assets.get_all.service';
export declare class WalletAssetsGetAllController {
    private readonly walletAssetsGetAllService;
    constructor(walletAssetsGetAllService: WalletAssetsGetAllService);
    getAll(wallet_id: string): Promise<({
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
