import { WalletsGetAllService } from './wallets.get_all.service';
export declare class WalletsGetAllController {
    private readonly walletsGetAllService;
    constructor(walletsGetAllService: WalletsGetAllService);
    getAll(): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
    }[]>;
}
