/**
 * Jest 設定檔 - 初始化 fixme
 * Jest Setup File - Initialize fixme
 *
 * 透過 setupFilesAfterEnv 載入 fixme 函數並掛載到全域
 * Load fixme function and mount to global via setupFilesAfterEnv
 */
/// <reference types="jest" />
import { initFixme } from './jest-fixme';
import type { Global } from '@jest/types';

/**
 * 初始化 fixme
 * Initialize fixme
 */
export function setupFixme(): void
{
	/**
	 * 初始化 fixme 並掛載到全域
	 * Initialize fixme and mount to global
	 */
	initFixme(globalThis as typeof globalThis & {
		it: Global.GlobalAdditions['it'];
		test: Global.GlobalAdditions['test'];
	});
}

export default setupFixme;
