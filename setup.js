"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupFixme = exports.initFixme = void 0;
const tslib_1 = require("tslib");
const jest_fixme_setup_1 = tslib_1.__importDefault(require("./lib/jest-fixme-setup"));
Object.defineProperty(exports, "setupFixme", { enumerable: true, get: function () { return jest_fixme_setup_1.default; } });
var jest_fixme_1 = require("./lib/jest-fixme");
Object.defineProperty(exports, "initFixme", { enumerable: true, get: function () { return jest_fixme_1.initFixme; } });
/**
 * 自動執行初始化
 * Auto execute initialization
 */
(0, jest_fixme_setup_1.default)();
//# sourceMappingURL=setup.js.map