import type { Global } from '@jest/types';

declare global
{
	namespace jest
	{
		// noinspection ES6ConvertVarToLetConst
		/** 執行測試但忽略其失敗，並在自定義 Reporter 中統計 */
		var fixme: Global.GlobalAdditions['it'];

		interface It
		{
			/** 執行測試但忽略其失敗，並在自定義 Reporter 中統計 */
			fixme: Global.GlobalAdditions['it'];
		}

		// @ts-ignore
		interface Test
		{
			/** 執行測試但忽略其失敗，並在自定義 Reporter 中統計 */
			fixme: Global.GlobalAdditions['it'];
		}
	}

	// eslint-disable-next-line @typescript-eslint/no-namespace
	namespace GlobalThis
	{
		/** 全域 fixme 結果 / Global fixme results */
		// @ts-ignore
		let __FIXME_RESULTS__: IFixmeResult[];
	}
}
