import { PrismaService } from '../../infra/prisma.service';
import { OrderExecuteDTO } from './order_execute.dto';
export declare class OrdersExecuteService {
    private readonly prismaService;
    constructor(prismaService: PrismaService);
    execute({ broker_transaction_id, negotiated_shares, order_id, price, related_investor_id, status, }: OrderExecuteDTO): Promise<void>;
}
