import { WalletsCreateService } from './wallets.create.service';
export declare class WalletsCreateController {
    private readonly walletsCreateService;
    constructor(walletsCreateService: WalletsCreateService);
    create(body: {
        id: string;
    }): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
    }>;
}
