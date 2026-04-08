/**
 * jest-fixme 主入口點
 * jest-fixme main entry point
 *
 * @see https://github.com/facebook/jest
 */
import type * as I_ from './lib/types';

export {
	IFixmeResult,
	IFixmeFunction,
	createFixmeFunction,
	initFixme,
	fixmeResults,
} from './lib/jest-fixme';
