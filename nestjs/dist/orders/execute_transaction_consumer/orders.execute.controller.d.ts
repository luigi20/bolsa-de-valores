import { OrdersExecuteService } from './orders.execute.service';
import { OrderExecuteDTO } from './order_execute.dto';
export declare class OrdersExecuteController {
    private readonly ordersExecuteService;
    constructor(ordersExecuteService: OrdersExecuteService);
    executeTransaction(body: OrderExecuteDTO): Promise<void>;
}
