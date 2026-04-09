"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupFixme = setupFixme;
/**
 * Jest 設定檔 - 初始化 fixme
 * Jest Setup File - Initialize fixme
 *
 * 透過 setupFilesAfterEnv 載入 fixme 函數並掛載到全域
 * Load fixme function and mount to global via setupFilesAfterEnv
 */
/// <reference types="jest" />
const jest_fixme_1 = require("./jest-fixme");
/**
 * 初始化 fixme
 * Initialize fixme
 */
function setupFixme() {
    /**
     * 初始化 fixme 並掛載到全域
     * Initialize fixme and mount to global
     */
    (0, jest_fixme_1.initFixme)(globalThis);
}
exports.default = setupFixme;
//# sourceMappingURL=jest-fixme-setup.js.map