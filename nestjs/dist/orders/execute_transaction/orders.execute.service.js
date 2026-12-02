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
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersExecuteService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../infra/prisma.service");
const client_1 = require("@prisma/client");
let OrdersExecuteService = class OrdersExecuteService {
    prismaService;
    constructor(prismaService) {
        this.prismaService = prismaService;
    }
    async execute({ broker_transaction_id, negotiated_shares, order_id, price, related_investor_id, status, }) {
        return this.prismaService.$transaction(async (prisma) => {
            const order = await prisma.order.findUniqueOrThrow({
                where: { id: order_id },
            });
            await prisma.order.update({
                where: { id: order_id, version: order.version },
                data: {
                    partial: order.partial - negotiated_shares,
                    status: status,
                    Transactions: {
                        create: {
                            broker_transaction_id: broker_transaction_id,
                            related_investor_id: related_investor_id,
                            shares: negotiated_shares,
                            price: price,
                        },
                        version: { increment: 1 },
                    },
                },
            });
            if (status === client_1.OrderStatus.CLOSED) {
                await prisma.asset.update({
                    where: { id: order.asset_id },
                    data: {
                        price: price,
                    },
                });
                const wallet_asset = await prisma.walletAsset.findUnique({
                    where: {
                        wallet_id_asset_id: {
                            asset_id: order.asset_id,
                            wallet_id: order.wallet_id,
                        },
                    },
                });
                if (wallet_asset) {
                    await prisma.walletAsset.update({
                        where: {
                            wallet_id_asset_id: {
                                asset_id: order.asset_id,
                                wallet_id: order.wallet_id,
                            },
                            version: wallet_asset.version,
                        },
                        data: {
                            shares: order.type === client_1.OrderType.BUY
                                ? wallet_asset.shares + order.shares
                                : wallet_asset.shares - order.shares,
                            version: { increment: 1 },
                        },
                    });
                }
                else {
                    await prisma.walletAsset.create({
                        data: {
                            asset_id: order.asset_id,
                            wallet_id: order.wallet_id,
                            shares: negotiated_shares,
                            version: 1,
                        },
                    });
                }
            }
        });
    }
};
exports.OrdersExecuteService = OrdersExecuteService;
exports.OrdersExecuteService = OrdersExecuteService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], OrdersExecuteService);
//# sourceMappingURL=orders.execute.service.js.map