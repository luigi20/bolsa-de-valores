import { PrismaService } from '../../infra/prisma.service';
import { InitTransactionDTO } from './order.dto';
import { ClientKafka } from '@nestjs/microservices';
export declare class OrdersCreateService {
    private readonly prismaService;
    private readonly kafkaClient;
    constructor(prismaService: PrismaService, kafkaClient: ClientKafka);
    execute({ asset_id, price, shares, type, wallet_id, }: InitTransactionDTO): Promise<{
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
