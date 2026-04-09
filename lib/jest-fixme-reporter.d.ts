import type { AggregatedResult, Test, TestContext, TestResult } from '@jest/test-result';
import type { Reporter } from '@jest/reporters';
import { IFixmeReporterOptions } from './types';
/**
 * FixmeReporter 類別實現
 * FixmeReporter class implementation
 */
declare class FixmeReporter implements Reporter {
    /** Jest 全域配置 / Jest global configuration */
    private _globalConfig;
    /** Reporter 選項配置 / Reporter options configuration */
    private _options;
    /**
     * 建構函式
     * Constructor
     *
     * @param globalConfig - Jest 全域配置 / Jest global configuration
     * @param options - Reporter 選項 / Reporter options
     */
    constructor(globalConfig: unknown, options?: IFixmeReporterOptions);
    /**
     * 測試結果處理
     * Test result handler
     *
     * @param test - Test 上下文 / Test context
     * @param testResult - 測試結果 / Test result
     */
    onTestResult(test: Test, testResult: TestResult): void;
    /**
     * 測試執行完成
     * Test run complete
     *
     * @param contexts - 測試上下文集合 / Test contexts set
     * @param results - 聚合測試結果 / Aggregated test results
     */
    onRunComplete(contexts: Set<TestContext>, results: AggregatedResult): void;
}
export default FixmeReporter;
