/**
 * Jest fixme 函式實現
 * Jest fixme function implementation
 *
 * 提供 fixme() API，讓測試可以正常執行，但即使發生錯誤也不會導致整個測試結果失敗
 * Provides fixme() API that allows tests to execute normally but won't fail the entire test suite
 *
 * @see https://github.com/facebook/jest
 */
import { IFixmeFunction, IFixmeResult } from './types';
/**
 * 儲存所有 fixme 測試結果的陣列
 * Array storing all fixme test results
 */
export declare const fixmeResults: IFixmeResult[];
declare global {
    namespace GlobalThis {
        /** 全域 fixme 結果 / Global fixme results */
        let __FIXME_RESULTS__: IFixmeResult[];
    }
}
/**
 * 建立 fixme 測試函式
 * Create fixme test function
 *
 * @param testFn - 原始的 test 函式 / Original test function
 * @returns fixme 函式 / fixme function
 */
export declare function createFixmeFunction(testFn: typeof test): IFixmeFunction;
/**
 * 初始化 fixme 函式並掛載到全域
 * Initialize fixme function and mount to global
 *
 * @param jestObj - Jest 物件 / Jest object
 */
export declare function initFixme(jestObj: typeof globalThis & {
    it: typeof test;
    test: typeof test;
}): void;
declare const _default: {
    createFixmeFunction: typeof createFixmeFunction;
    initFixme: typeof initFixme;
    fixmeResults: IFixmeResult[];
};
export default _default;
