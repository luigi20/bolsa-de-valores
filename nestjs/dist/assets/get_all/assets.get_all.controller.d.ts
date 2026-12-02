import { AssetsGetAllService } from './assets.get_all.service';
export declare class AssetsGetAllController {
    private readonly assetsGetAllService;
    constructor(assetsGetAllService: AssetsGetAllService);
    getAll(): Promise<{
        symbol: string;
        id: string;
        price: number;
        created_at: Date;
        updated_at: Date;
    }[]>;
}
