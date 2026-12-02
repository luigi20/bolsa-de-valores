import { AssetsCreateService } from './assets.create.service';
export declare class AssetsCreateController {
    private readonly assetsCreateService;
    constructor(assetsCreateService: AssetsCreateService);
    create(body: {
        id: string;
        symbol: string;
        price: number;
    }): Promise<{
        symbol: string;
        id: string;
        price: number;
        created_at: Date;
        updated_at: Date;
    }>;
}
