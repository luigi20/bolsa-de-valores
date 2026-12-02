"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersCreateService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../infra/prisma.service");
const client_1 = require("@prisma/client");
const microservices_1 = require("@nestjs/microservices");
let OrdersCreateService = class OrdersCreateService {
    prismaService;
    kafkaClient;
    constructor(prismaService, kafkaClient) {
        this.prismaService = prismaService;
        this.kafkaClient = kafkaClient;
    }
    async execute({ asset_id, price, shares, type, wallet_id, }) {
        const order = await this.prismaService.order.create({
            data: {
                asset_id: asset_id,
                price: price,
                shares: shares,
                wallet_id: wallet_id,
                type: type,
                status: client_1.OrderStatus.PENDING,
                partial: shares,
                version: 1,
            },
        });
        this.kafkaClient.emit('input', {
            order_id: order.id,
            investor_id: order.wallet_id,
            asset_id: order.asset_id,
            shares: order.shares,
            price: order.price,
            order_type: order.type,
        });
        return order;
    }
};
exports.OrdersCreateService = OrdersCreateService;
exports.OrdersCreateService = OrdersCreateService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)('ORDERS_PUBLISHER')),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        microservices_1.ClientKafka])
], OrdersCreateService);
//# sourceMappingURL=orders.create.service.js.map