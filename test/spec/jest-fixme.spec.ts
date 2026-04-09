/**
 * fixme 功能測試
 * fixme functionality test
 *
 * @noUnusedLocals:false
 * @noUnusedParameters:false
 */

/// <reference types="jest" />
/// <reference types="node" />

import { createFixmeFunction, fixmeResults } from '../../lib/jest-fixme';
import { IFixmeResult } from '../../lib/types';

describe('jest-fixme lib', () =>
{
	beforeEach(() =>
	{
		// 每個測試前清空結果
		// Clear results before each test
		fixmeResults.length = 0;
	});

	describe('IFixmeResult interface', () =>
	{
		it('should have correct shape', () =>
		{
			const result: IFixmeResult = {
				title: 'test',
				status: 'passed',
				duration: 100,
				error: null,
				isFixme: true,
			};

			expect(result.title).toBe('test');
			expect(result.status).toBe('passed');
			expect(result.isFixme).toBe(true);
		});

		it('should accept pending status', () =>
		{
			const result: IFixmeResult = {
				title: 'test',
				status: 'pending',
				isFixme: true,
			};

			expect(result.status).toBe('pending');
		});

		it('should accept failed status', () =>
		{
			const result: IFixmeResult = {
				title: 'test',
				status: 'failed',
				isFixme: true,
			};

			expect(result.status).toBe('failed');
		});
	});

	describe('global __FIXME_RESULTS__', () =>
	{
		it('should exist after calling createFixmeFunction', () =>
		{
			// Create fixme function which initializes globalThis.__FIXME_RESULTS__
			createFixmeFunction(test);
			expect(globalThis.__FIXME_RESULTS__).toBeDefined();
		});

		it('should be the same reference as fixmeResults', () =>
		{
			createFixmeFunction(test);
			expect(globalThis.__FIXME_RESULTS__).toBe(fixmeResults);
		});
	});

	describe('createFixmeFunction', () =>
	{
		it('should return a function', () =>
		{
			const fixme = createFixmeFunction(test);
			expect(typeof fixme).toBe('function');
		});

		it('should have skip, only, todo methods', () =>
		{
			const fixme = createFixmeFunction(test);
			expect(typeof fixme.skip).toBe('function');
			expect(typeof fixme.only).toBe('function');
			expect(typeof fixme.todo).toBe('function');
		});
	});
});
