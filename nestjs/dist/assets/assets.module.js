"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssetsModule = void 0;
const common_1 = require("@nestjs/common");
const assets_create_controller_1 = require("./create/assets.create.controller");
const assets_create_service_1 = require("./create/assets.create.service");
const assets_get_all_controller_1 = require("./get_all/assets.get_all.controller");
const assets_get_all_service_1 = require("./get_all/assets.get_all.service");
let AssetsModule = class AssetsModule {
};
exports.AssetsModule = AssetsModule;
exports.AssetsModule = AssetsModule = __decorate([
    (0, common_1.Module)({
        controllers: [assets_create_controller_1.AssetsCreateController, assets_get_all_controller_1.AssetsGetAllController],
        providers: [assets_create_service_1.AssetsCreateService, assets_get_all_service_1.AssetsGetAllService],
    })
], AssetsModule);
//# sourceMappingURL=assets.module.js.map