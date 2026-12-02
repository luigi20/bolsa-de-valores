import { OrdersCreateService } from './orders.create.service';
import { InitTransactionDTO } from './order.dto';
export declare class OrdersCreateController {
    private readonly ordersCreateService;
    constructor(ordersCreateService: OrdersCreateService);
    create(wallet_id: string, body: InitTransactionDTO): Promise<{
        id: string;
        shares: number;
        price: number;
        type: import("@prisma/client").$Enums.OrderType;
        status: import("@prisma/client").$Enums.OrderStatus;
        version: number;
        partial: number;
        created_at: Date;
        updated_at: Date;
        wallet_id: string;
        asset_id: string;
    }>;
}
