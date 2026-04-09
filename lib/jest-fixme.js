"use strict";
/**
 * Jest fixme 函式實現
 * Jest fixme function implementation
 *
 * 提供 fixme() API，讓測試可以正常執行，但即使發生錯誤也不會導致整個測試結果失敗
 * Provides fixme() API that allows tests to execute normally but won't fail the entire test suite
 *
 * @see https://github.com/facebook/jest
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.fixmeResults = void 0;
exports.createFixmeFunction = createFixmeFunction;
exports.initFixme = initFixme;
/**
 * 儲存所有 fixme 測試結果的陣列
 * Array storing all fixme test results
 */
exports.fixmeResults = [];
/**
 * 檢查是否為 async 函式
 * Check if function is async
 *
 * @param fn - 要檢查的函式 / Function to check
 * @returns 是否為 async / Whether it's async
 */
function isAsyncFunction(fn) {
    return fn.constructor.name === 'AsyncFunction' || fn.toString().includes('__awaiter');
}
/**
 * 建立 fixme 測試函式
 * Create fixme test function
 *
 * @param testFn - 原始的 test 函式 / Original test function
 * @returns fixme 函式 / fixme function
 */
function createFixmeFunction(testFn) {
    /**
     * fixme 測試函式
     * fixme test function
     *
     * 允許測試執行但忽略失敗，不影響整體測試結果
     * Allows tests to execute but ignores failures, not affecting overall test results
     *
     * @param title - 測試標題 / Test title (記錄到 fixmeResults 中 / Recorded to fixmeResults)
     * @param fn - 測試函式 / Test function
     * @param timeout - 逾時時間（毫秒）/ Timeout in milliseconds
     * @returns jest test instance
     */
    function fixme(title, fn, timeout) {
        // 先記錄這個 fixme 測試
        // Record this fixme test first
        exports.fixmeResults.push({
            title,
            status: 'pending',
            isFixme: true,
        });
        // 使用原始 test 函式建立測試
        // Create test using original test function
        // @ts-ignore - Jest 類型複雜，async 函式返回 void 與 test 相容
        // Jest types are complex, async function returning void is compatible with test
        return testFn(title, async (...argv) => {
            const startTime = Date.now();
            let status = 'passed';
            let error = null;
            try {
                /**
                 * 支援同步與非同步函式
                 * Support sync and async functions
                 */
                // @ts-ignore
                await fn(...argv);
            }
            catch (err) {
                // 捕获錯誤但記錄為 failed 而不拋出
                // Capture error but mark as failed without throwing
                status = 'failed';
                error = err;
                // 輸出錯誤訊息讓 Reporter 可以抓取
                // Output error message for Reporter to capture
                console.error(`\n❌ fixme failed (ignored): ${title}`);
                if (error instanceof Error && error.message) {
                    console.error(`   → ${error.message}`);
                }
            }
            const duration = Date.now() - startTime;
            // 更新結果
            // Update results
            const result = exports.fixmeResults.find(r => r.title === title);
            if (result) {
                result.status = status;
                result.duration = duration;
                result.error = error;
            }
            // 關鍵：不 re-throw → Jest 不會把這個 test 算失敗
            // Key: don't re-throw → Jest won't count this test as failed
        }, timeout);
    }
    // 繼承 test 的其他方法
    // Inherit other methods from test
    fixme.skip = testFn.skip;
    fixme.only = testFn.only;
    fixme.todo = testFn.todo;
    // 初始化全域變數
    // Initialize global variable
    globalThis.__FIXME_RESULTS__ = exports.fixmeResults;
    return fixme;
}
/**
 * 初始化 fixme 函式並掛載到全域
 * Initialize fixme function and mount to global
 *
 * @param jestObj - Jest 物件 / Jest object
 */
function initFixme(jestObj) {
    const fixmeFn = createFixmeFunction(jestObj.test);
    // 掛載到全域
    // Mount to global
    jestObj.globalThis.fixme = fixmeFn;
    jestObj.globalThis.__FIXME_RESULTS__ = exports.fixmeResults;
    // 擴展 it 和 test 以支援鏈式語法 it.fixme / test.fixme
    // Extend it and test to support chainable syntax it.fixme / test.fixme
    extendWithFixme(jestObj.it);
    extendWithFixme(jestObj.test);
}
/**
 * 擴展物件以支援 .fixme 鏈式語法
 * Extend object to support .fixme chainable syntax
 *
 * @param target - 目標物件（it 或 test）/ Target object (it or test)
 */
function extendWithFixme(target) {
    /**
     * 檢查目標是否已經有 fixme 方法
     * Check if target already has fixme method
     */
    const origFixme = target.fixme;
    if (!origFixme) {
        target.fixme = createFixmeFunction(target);
    }
}
exports.default = {
    createFixmeFunction,
    initFixme,
    fixmeResults: exports.fixmeResults,
};
//# sourceMappingURL=jest-fixme.js.map