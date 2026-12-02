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
exports.OrdersExecuteController = void 0;
const common_1 = require("@nestjs/common");
const orders_execute_service_1 = require("./orders.execute.service");
const order_execute_dto_1 = require("./order_execute.dto");
let OrdersExecuteController = class OrdersExecuteController {
    ordersExecuteService;
    constructor(ordersExecuteService) {
        this.ordersExecuteService = ordersExecuteService;
    }
    async executeTransaction(body) {
        return await this.ordersExecuteService.execute(body);
    }
};
exports.OrdersExecuteController = OrdersExecuteController;
__decorate([
    (0, common_1.Post)('execute'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [order_execute_dto_1.OrderExecuteDTO]),
    __metadata("design:returntype", Promise)
], OrdersExecuteController.prototype, "executeTransaction", null);
exports.OrdersExecuteController = OrdersExecuteController = __decorate([
    (0, common_1.Controller)('orders'),
    __metadata("design:paramtypes", [orders_execute_service_1.OrdersExecuteService])
], OrdersExecuteController);
//# sourceMappingURL=orders.execute.controller.js.map