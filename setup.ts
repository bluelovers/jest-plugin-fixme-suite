/**
 * jest-fixme-setup 主入口點
 * jest-fixme-setup main entry point
 *
 * 透過 setupFilesAfterEnv 載入
 * Load via setupFilesAfterEnv
 */
import type * as I_ from './lib/types';

import { default as setupFixme } from './lib/jest-fixme-setup';
export { initFixme } from './lib/jest-fixme';

/**
 * 自動執行初始化
 * Auto execute initialization
 */
setupFixme();

export { setupFixme };
