/**
 * Jest 配置範例 - 使用 fixme plugin
 * Jest Configuration Example - Using fixme plugin
 *
 * 兩種使用方式：
 * 1. Plugin 方式：透過 setupFilesAfterEnv 載入
 * 2. 直接引用：在測試檔案中直接 import 使用
 */

module.exports = {
	// 方式一：Plugin 方式載入（推薦）
	// Method 1: Load as plugin (recommended)
	setupFilesAfterEnv: [
		// '<rootDir>/lib/jest-fixme-setup.ts',  // 直接使用源碼
		// '<rootDir>/lib/jest-fixme-setup.js',  // 或編譯後的 JS
	],

	// 加入自訂 Reporter
	// Add custom Reporter
	reporters: [
		// 方式一：直接指定路徑（需要編譯後使用）
		// Method 1: Direct path (need compiled)
		// ['<rootDir>/lib/jest-fixme-reporter.js', {}],

		// 方式二：使用 moduleNameMapper 映射
		// Method 2: Use moduleNameMapper
		// 'jest-fixme-reporter',
	],

	// 如果需要映射模組名稱
	// If need to map module names
	// moduleNameMapper: {
	// 	// 映射到編譯後的檔案
	// 	// Map to compiled files
	// 	'^jest-fixme-reporter$': '<rootDir>/lib/jest-fixme-reporter.js',
	// },

	// 測試檔案匹配
	// Test file matching
	testMatch: [
		'**/__tests__/**/*.[jt]s?(x)',
		'**/?(*.)+(spec|test).[jt]s?(x)',
	],

	// 轉換器配置
	// Transformer configuration
	transform: {
		'^.+\\.(ts|tsx)$': [
			'ts-jest',
			{
				tsconfig: {
					// 允許 Synthetic Default Imports
					// Allow Synthetic Default Imports
					esModuleInterop: true,
				},
			},
		],
	},
};
