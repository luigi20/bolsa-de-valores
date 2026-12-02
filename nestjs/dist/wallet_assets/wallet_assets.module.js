"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WalletAssetsModule = void 0;
const common_1 = require("@nestjs/common");
const wallet_assets_get_all_controller_1 = require("./get_all/wallet_assets.get_all.controller");
const wallet_assets_create_controller_1 = require("./create/wallet_assets.create.controller");
const wallet_assets_get_all_service_1 = require("./get_all/wallet_assets.get_all.service");
const wallet_assets_create_service_1 = require("./create/wallet_assets.create.service");
let WalletAssetsModule = class WalletAssetsModule {
};
exports.WalletAssetsModule = WalletAssetsModule;
exports.WalletAssetsModule = WalletAssetsModule = __decorate([
    (0, common_1.Module)({
        controllers: [wallet_assets_create_controller_1.WalletAssetsCreateController, wallet_assets_get_all_controller_1.WalletAssetsGetAllController],
        providers: [wallet_assets_create_service_1.WalletAssetsCreateService, wallet_assets_get_all_service_1.WalletAssetsGetAllService],
    })
], WalletAssetsModule);
//# sourceMappingURL=wallet_assets.module.js.map