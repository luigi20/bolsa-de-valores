import { PrismaService } from '../../infra/prisma.service';
export declare class OrdersGetService {
    private readonly prismaService;
    constructor(prismaService: PrismaService);
    execute(wallet_id: string): Promise<({
        asset: {
            symbol: string;
            id: string;
        };
        transactions: {
            id: string;
            price: number;
            created_at: Date;
            updated_at: Date;
            shares: number;
            order_id: string;
            related_investor_id: string;
        }[];
    } & {
        id: string;
        price: number;
        created_at: Date;
        updated_at: Date;
        wallet_id: string;
        asset_id: string;
        shares: number;
        version: number;
        type: import("@prisma/client").$Enums.OrderType;
        status: import("@prisma/client").$Enums.OrderStatus;
        partial: number;
    })[]>;
}
