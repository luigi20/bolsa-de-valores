import { OrdersExecuteService } from '../execute_transaction/orders.execute.service';
type ExecuteTransactionMessage = {
    order_id: string;
    investor_id: string;
    asset_id: string;
    order_type: string;
    status: 'OPEN' | 'CLOSED';
    partial: number;
    shares: number;
    transactions: {
        transaction_id: string;
        buyer_id: string;
        seller_id: string;
        asset_id: string;
        shares: number;
        price: number;
    }[];
};
export declare class OrdersExecuteConsumerController {
    private readonly ordersExecuteService;
    constructor(ordersExecuteService: OrdersExecuteService);
    executeTransactionConsumer(message: ExecuteTransactionMessage): Promise<void>;
}
export {};
