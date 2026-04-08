/**
 * Jest 設定檔 - 初始化 fixme
 * Jest Setup File - Initialize fixme
 *
 * 透過 setupFilesAfterEnv 載入 fixme 函數並掛載到全域
 * Load fixme function and mount to global via setupFilesAfterEnv
 */

import { initFixme } from './jest-fixme';

/**
 * 初始化 fixme
 * Initialize fixme
 */
export function setupFixme(): void
{
	// 初始化 fixme 並掛載到全域
	// Initialize fixme and mount to global
	initFixme(globalThis as typeof globalThis & {
		it: typeof import('@jest/core').test;
		test: typeof import('@jest/core').test;
	});
}

// 自動執行初始化
// Auto execute initialization
setupFixme();

export default setupFixme;
