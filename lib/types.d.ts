import type { Global } from '@jest/types';
declare global {
    namespace jest {
        /** 執行測試但忽略其失敗，並在自定義 Reporter 中統計 */
        var fixme: Global.GlobalAdditions['it'];
        interface It {
            /** 執行測試但忽略其失敗，並在自定義 Reporter 中統計 */
            fixme: Global.GlobalAdditions['it'];
        }
        interface Test {
            /** 執行測試但忽略其失敗，並在自定義 Reporter 中統計 */
            fixme: Global.GlobalAdditions['it'];
        }
    }
    namespace GlobalThis {
        /** 全域 fixme 結果 / Global fixme results */
        let __FIXME_RESULTS__: IFixmeResult[];
    }
    namespace NodeJS {
        interface ProcessEnv {
            /** 控制是否禁用 FIXME SUMMARY / Control whether to disable FIXME SUMMARY */
            JEST_FIXME_DISABLE_SUMMARY?: string;
            /** 控制是否禁用每個 fixme 的詳細結果 / Control whether to disable each fixme detail */
            JEST_FIXME_DISABLE_DETAILS?: string;
        }
    }
}
/**
 * FixmeReporter 選項接口
 * FixmeReporter options interface
 */
export interface IFixmeReporterOptions {
    /** 是否禁用 FIXME SUMMARY / Whether to disable FIXME SUMMARY */
    disableSummary?: boolean;
    /** 是否禁用每個 fixme 的詳細結果 / Whether to disable each fixme detail */
    disableDetails?: boolean;
}
/**
 * fixme 測試結果類型
 * fixme test result type
 */
export interface IFixmeResult {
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
