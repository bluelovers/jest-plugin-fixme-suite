# jest-fixme 插件概念說明

一個自訂的 Jest 插件，提供 `fixme()` API，讓測試可以正常執行，但即使發生錯誤也不會導致整個測試結果失敗，並獨立顯示統計。

## 核心需求與概念

- 與 `test()`、`it()` 使用方式完全相同
- 測試會**真正執行**（包含所有 expect、async、beforeEach 等）
- 測試失敗時不會讓整體 suite 失敗（CI 不會變紅）
- 在測試結束後顯示 fixme 統計，例如：
  ```
  ============================
  3 fixme, 1 passed, 2 failed
  ============================
  ```

## 設計概念

### 1. fixme 測試函數
- 強化原生 `test()` 
- 捕捉到錯誤後 **不重新拋出**，讓 Jest 認為該測試通過
- 記錄每個 fixme 的標題、執行結果（passed/failed）和錯誤資訊

### 2. 自訂 Reporter
- 建立一個 Jest Custom Reporter
- 統計並顯示通過與失敗的 fixme 數量
- 清楚標註「這些失敗不會影響整體測試結果」

### 3. 整合方式
- 透過 `setupFilesAfterEnv` 載入 fixme 函數並掛載到 `global.fixme`
- 在 `jest.config.js` 的 `reporters` 中加入自訂 reporter
- 支援 `fixme.skip`、`fixme.only`、`fixme.todo`

### 4. 使用方式概念

```js
fixme('這個功能還在修復中，但我想持續執行測試', () => {
  expect(currentImplementation()).toEqual(expectedResult);
});
```

優點

適合標記「已知問題、正在處理」的測試
不影響正常測試的失敗判定
方便團隊追蹤待修復項目
測試仍然會完整運行，可用來驗證其他相關功能是否受影響

注意事項

fixme 測試依然會執行所有 hook（beforeAll、afterEach 等）
統計資訊透過 global 變數在 reporter 中取得

此設計概念可直接實作，達到與 jest.todo、jest.skip 類似的便利性，但行為更接近「執行但不計失敗」。