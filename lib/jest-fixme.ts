/**
 * Jest fixme 函式實現
 * Jest fixme function implementation
 *
 * 提供 fixme() API，讓測試可以正常執行，但即使發生錯誤也不會導致整個測試結果失敗
 * Provides fixme() API that allows tests to execute normally but won't fail the entire test suite
 *
 * @see https://github.com/facebook/jest
 */

// 使用 @types/jest 而非 @jest/core
// Use @types/jest instead of @jest/core

/**
 * fixme 測試結果類型
 * fixme test result type
 */
export interface IFixmeResult
{
	/** 測試標題 / Test title */
	title: string;
	/** 執行狀態 / Execution status */
	status: 'pending' | 'passed' | 'failed';
	/** 執行時間（毫秒）/ Execution duration in milliseconds */
	duration?: number;
	/** 錯誤資訊 / Error information */
	error?: Error | null;
	/** 是否為 fixme 測試 / Whether this is a fixme test */
	isFixme: true;
}

/**
 * 儲存所有 fixme 測試結果的陣列
 * Array storing all fixme test results
 */
export const fixmeResults: IFixmeResult[] = [];

declare global
{
	// eslint-disable-next-line @typescript-eslint/no-namespace
	namespace GlobalThis
	{
		/** 全域 fixme 結果 / Global fixme results */
		// @ts-ignore
		let __FIXME_RESULTS__: IFixmeResult[];
	}
}

/**
 * fixme 函式類型
 * fixme function type
 */
export type IFixmeFunction = ((title: string, fn: jest.ProvidesCallback, timeout?: number) => jest.It) & {
	/** 跳過 fixme 測試 / Skip fixme tests */
	skip: typeof test.skip;
	/** 只執行 fixme 測試 / Only run fixme tests */
	only: typeof test.only;
	/** 標記為 todo / Mark as todo */
	todo: typeof test.todo;
};

/**
 * 檢查是否為 async 函式
 * Check if function is async
 *
 * @param fn - 要檢查的函式 / Function to check
 * @returns 是否為 async / Whether it's async
 */
function isAsyncFunction(fn: jest.ProvidesCallback): boolean
{
	return fn.constructor.name === 'AsyncFunction' || fn.toString().includes('__awaiter');
}

/**
 * 建立 fixme 測試函式
 * Create fixme test function
 *
 * @param testFn - 原始的 test 函式 / Original test function
 * @returns fixme 函式 / fixme function
 */
export function createFixmeFunction(testFn: typeof test): IFixmeFunction
{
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
	function fixme(title: string, fn: jest.ProvidesCallback, timeout?: number): jest.It
	{
		// 先記錄這個 fixme 測試
		// Record this fixme test first
		fixmeResults.push({
			title,
			status: 'pending',
			isFixme: true,
		});

		// 使用原始 test 函式建立測試
		// Create test using original test function
		// @ts-ignore - Jest 類型複雜，async 函式返回 void 與 test 相容
		// Jest types are complex, async function returning void is compatible with test
		return testFn(title, async (...argv: any[]) =>
		{
			const startTime = Date.now();
			let status: 'passed' | 'failed' = 'passed';
			let error: Error | null = null;

			try
			{
				/**
				 * 支援同步與非同步函式
				 * Support sync and async functions
				 */
				// @ts-ignore
				await fn(...argv);
			}
			catch (err: unknown)
			{
				// 捕获錯誤但記錄為 failed 而不拋出
				// Capture error but mark as failed without throwing
				status = 'failed';
				error = err as Error;

				// 輸出錯誤訊息讓 Reporter 可以抓取
				// Output error message for Reporter to capture
				console.error(`\n❌ fixme failed (ignored): ${title}`);
				if (error instanceof Error && error.message)
				{
					console.error(`   → ${error.message}`);
				}
			}

			const duration = Date.now() - startTime;

			// 更新結果
			// Update results
			const result = fixmeResults.find(r => r.title === title);
			if (result)
			{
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
	globalThis.__FIXME_RESULTS__ = fixmeResults;

	return fixme;
}

/**
 * 初始化 fixme 函式並掛載到全域
 * Initialize fixme function and mount to global
 *
 * @param jestObj - Jest 物件 / Jest object
 */
export function initFixme(jestObj: typeof globalThis & {
	it: typeof test;
	test: typeof test;
}): void
{
	const fixmeFn = createFixmeFunction(jestObj.test);

	// 掛載到全域
	// Mount to global
	jestObj.globalThis.fixme = fixmeFn;
	jestObj.globalThis.__FIXME_RESULTS__ = fixmeResults;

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
function extendWithFixme(target: typeof test): void
{
	/**
	 * 檢查目標是否已經有 fixme 方法
	 * Check if target already has fixme method
	 */
	const origFixme = (target as unknown as {
		fixme?: IFixmeFunction;
	}).fixme;

	if (!origFixme)
	{
		(target as unknown as {
			fixme: IFixmeFunction;
		}).fixme = createFixmeFunction(target);
	}
}

export default {
	createFixmeFunction,
	initFixme,
	fixmeResults,
};
