/**
 * Jest 自訂 Reporter - Fixme Reporter
 * Jest Custom Reporter - Fixme Reporter
 *
 * 統計並顯示 fixme 測試的通過與失敗數量
 * Statistics and display of fixme test pass/fail counts
 *
 * @see https://jestjs.io/docs/en/custom-reporters
 */

import type { AggregatedResult, Test, TestResult, TestContext } from '@jest/test-result';
import type { Reporter } from '@jest/reporters';
import { chalkByConsole } from 'debug-color2';

/**
 * FixmeReporter 選項接口
 * FixmeReporter options interface
 */
export interface IFixmeReporterOptions
{
	/** 是否顯示 FIXME SUMMARY / Whether to show FIXME SUMMARY */
	showSummary?: boolean;
	/** 是否顯示每個 fixme 的詳細結果 / Whether to show each fixme detail */
	showDetails?: boolean;
}

/**
 * FixmeReporter 類別實現
 * FixmeReporter class implementation
 */
class FixmeReporter implements Reporter
{
	/** Jest 全域配置 / Jest global configuration */
	private _globalConfig: unknown;
	/** Reporter 選項配置 / Reporter options configuration */
	private _options: IFixmeReporterOptions;

	/**
	 * 建構函式
	 * Constructor
	 *
	 * @param globalConfig - Jest 全域配置 / Jest global configuration
	 * @param options - Reporter 選項 / Reporter options
	 */
	constructor(globalConfig: unknown, options: IFixmeReporterOptions = {})
	{
		this._globalConfig = globalConfig;

		/**
		 * 優先使用選項，否則從環境變數讀取
		 * Prefer options, otherwise read from environment variables
		 */
		const envShowSummary = process.env.JEST_FIXME_SHOW_SUMMARY;
		const envShowDetails = process.env.JEST_FIXME_SHOW_DETAILS;

		this._options = {
			showSummary: options.showSummary ?? (envShowSummary === 'false' ? false : true),
			showDetails: options.showDetails ?? (envShowDetails === 'false' ? false : true),
			...options,
		};
	}

	/**
	 * 測試結果處理
	 * Test result handler
	 *
	 * @param test - Test 上下文 / Test context
	 * @param testResult - 測試結果 / Test result
	 */
	onTestResult(test: Test, testResult: TestResult): void
	{
		/**
		 * 這裡可以處理個別測試結果
		 * Here we can process individual test results
		 * 但主要邏輯在 onRunComplete
		 * But main logic is in onRunComplete
		 */
	}

	/**
	 * 測試執行完成
	 * Test run complete
	 *
	 * @param contexts - 測試上下文集合 / Test contexts set
	 * @param results - 聚合測試結果 / Aggregated test results
	 */
	onRunComplete(contexts: Set<TestContext>, results: AggregatedResult): void
	{
		/**
		 * 優先從全域變數獲取結果（較精確）
		 * Get results from global variable first (more accurate)
		 */
		const globalResults = (globalThis as unknown as {
			__FIXME_RESULTS__?: Array<{
				title: string;
				status: string;
				error?: Error | null;
				isFixme?: boolean;
			}>;
		}).__FIXME_RESULTS__;

		let fixmeResults: Array<{
			title: string;
			status: string;
			error?: Error | null;
		}> = [];

		if (globalResults && globalResults.length > 0)
		{
			/**
			 * 過濾出 fixme 測試結果
			 * Filter fixme test results
			 */
			fixmeResults = globalResults.filter(r => r.isFixme);
		}
		else
		{
			/**
			 * 備用方案：從 testResults 標題中解析
			 * Fallback: parse from testResults titles
			 */
			results.testResults.forEach((suite) =>
			{
				suite.testResults.forEach((testCase) =>
				{
					if (testCase.title.startsWith('[FIXME]') || testCase.title.includes('fixme'))
					{
						fixmeResults.push({
							title: testCase.title,
							status: testCase.status,
							// @ts-ignore
							error: testCase.failureMessages?.[0],
						});
					}
				});
			});
		}

		if (fixmeResults.length === 0)
		{
			return;
		}

		let passed = 0;
		let failed = 0;

		fixmeResults.forEach((item) =>
		{
			if (item.status === 'passed')
			{
				passed++;
			}
			else
			{
				failed++;
			}
		});

		const total = fixmeResults.length;

		/**
		 * 根據選項決定是否顯示
		 * Decide whether to display based on options
		 */
		if (!this._options.showSummary)
		{
			return;
		}

		/**
		 * 使用顏色輸出，配合 Jest 預設風格
		 * Use colored output, matching Jest default style
		 */
		chalkByConsole((chalk, console) =>
		{
			/**
			 * 顯示每個 fixme 的狀態（如果啟用）
			 * Show each fixme status (if enabled)
			 */
			if (this._options.showDetails)
			{
				console.log('\n' + '='.repeat(60));
				console.log(`${chalk.cyan('FIXME SUMMARY')}`);
				console.log('='.repeat(60));

				fixmeResults.forEach((item) =>
				{
					if (item.status === 'passed')
					{
						console.log(`${chalk.green(' PASS ')} ${item.title}`);
					}
					else
					{
						console.log(`${chalk.red(' FAIL ')} ${item.title}`);
						if (item.error)
						{
							const msg = item.error instanceof Error ? item.error.message : String(item.error);
							console.log(`   ${chalk.yellow('→')} ${msg.split('\n')[0]}`);
						}
					}
				});

				console.log('\n' + '-'.repeat(60));
			}

			/**
			 * 配合 Jest 預設風格對齊數字
			 * Align numbers matching Jest default style
			 */
			console.log(`FIXME Tests: ${chalk.green(`${passed}`)} passed, ${chalk.red(`${failed}`)} failed, ${total} total`);
			console.log(`(${chalk.yellow('These failures do not affect overall test results / CI status')})`);

			if (this._options.showDetails)
			{
				console.log('='.repeat(60) + '\n');
			}
		});
	}
}

export default FixmeReporter;
