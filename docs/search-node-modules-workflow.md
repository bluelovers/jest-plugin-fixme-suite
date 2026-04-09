# 搜尋 node_modules 中的套件 - 工作流程指南

## 概述

當需要尋找已安裝套件的路徑時，不同的工具和環境會有不同的行為。本文記錄在 Windows 環境下（特别是使用 pnpm 時）搜尋 node_modules 中套件的最佳實踐。

---

## 問題背景

### pnpm 目錄結構特性

pnpm 使用獨特的目錄結構：
- **真實檔案**位於 `.pnpm/` 目錄下
- `node_modules/` 中的套件是**符號連結**（symbolic link）

```
node_modules/
├── env-bool → .pnpm/env-bool@2.0.2/node_modules/env-bool
└── .pnpm/
    └── env-bool@2.0.2/
        └── node_modules/
            └── env-bool/
```

### 常見問題

使用 Glob 工具搜尋時，可能無法找到符號連結指向的套件：
```
// ❌ Glob 找不到
glob('node_modules/env-bool/**/*')

// ✅ PowerShell 找得到
Get-ChildItem -Path node_modules -Recurse -Directory -Filter env-bool
```

---

## 搜尋方法與流程

### PowerShell

**執行環境**：PowerShell

```powershell
# 搜尋套件目錄
powershell -Command "dir node_modules/<pkg>"

# 完整遞迴搜尋
powershell -Command "Get-ChildItem -Path node_modules -Recurse -Directory -Filter <pkg>"
```

**範例**：
```powershell
powershell -Command "dir node_modules/env-bool"
```

**輸出**：
```
    Directory: D:\project\node_modules\env-bool

Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
d-----        2026/4/9        12:53                dist
d-----        2026/4/9        12:53                src
-a----        2026/4/9        12:53             100 package.json
```

---

### cmd

**執行環境**：cmd

```cmd
# 搜尋套件檔案（遞迴）
cmd /c "dir node_modules\<pkg> /s /b"
```

**⚠️ 注意**：此語法需要在 cmd.exe 中執行，PowerShell 無法直接使用 `/s /b` 參數

**範例**：
```cmd
cmd /c "dir node_modules\env-bool /s /b"
```

**輸出**：
```
D:\project\node_modules\env-bool\dist\index.cjs
D:\project\node_modules\env-bool\package.json
D:\project\node_modules\env-bool\src\index.ts
...
```

---

### Node.js

**執行環境**：Node.js

```node
# 取得套件入口點路徑
node -e "console.log(require.resolve('<pkg>'))"

# 取得套件根目錄
node -e "console.log(require.resolve('<pkg>/package.json'))"
```

**範例**：
```node
node -e "console.log(require.resolve('env-bool'))"
```

**輸出**：
```
D:\project\node_modules\.pnpm\env-bool@2.0.2\node_modules\env-bool\dist\index.cjs
```

---

### Glob（有限制）

**執行環境**：Node.js

**限制**：當 pnpm 使用符號連結時，Glob 可能無法正確解析

```typescript
import { glob } from 'glob';

// 嘗試搜尋
const files = glob('node_modules/env-bool/**/*');

// 解決方案：搜尋 .pnpm 目錄
const files = glob('node_modules/.pnpm/**/env-bool/**/*');
```

---

## 快速查詢表

| 需求 | 命令 |
|------|------|
| 搜尋套件目錄 | `powershell -Command "dir node_modules/<pkg>"` |
| 完整遞迴搜尋 | `powershell -Command "Get-ChildItem -Path node_modules -Recurse -Directory -Filter <pkg>"` |
| 搜尋套件檔案（遞迴） | `cmd /c "dir node_modules\<pkg> /s /b"` |
| 取得入口點 | `node -e "console.log(require.resolve('<pkg>'))"` |
| 取得根目錄 | `node -e "console.log(require.resolve('<pkg>/package.json'))"` |

---

## 搜尋流程決策樹

```
需要搜尋 node_modules 中的套件？
    │
    ├─ 是 → 使用 PowerShell？
    │         │
    │         ├─ 是 → powershell -Command "dir node_modules/<pkg>"
    │         │         或 powershell -Command "Get-ChildItem ... -Filter <pkg>"
    │         │
    │         └─ 否 → 使用 cmd？
    │                   │
    │                   ├─ 是 → cmd /c "dir node_modules\<pkg> /s /b"
    │                   │
    │                   └─ 否 → node -e "require.resolve('...')"
    │
    └─ 否 → 結束
```

---

## 常見錯誤排除

### Glob 找不到 pnpm 套件

**原因**：Glob 無法處理 pnpm 的符號連結結構

**解決方案**：
1. 使用 PowerShell `Get-ChildItem`
2. 使用 Node.js `require.resolve()`
3. 或直接搜尋 `.pnpm/` 目錄

### require() 找不到模組

**原因**：套件未正確安裝或路徑錯誤

**解決方案**：
```bash
# 檢查是否已安裝
pnpm list <package>

# 重新安裝
pnpm install <package>
```

---

## 範例：搜尋 env-bool 套件

### Step 1：使用 PowerShell 搜尋目錄

```powershell
powershell -Command "dir node_modules/env-bool"
```

### Step 2：使用 cmd 搜尋檔案

```cmd
cmd /c "dir node_modules\env-bool /s /b"
```

### Step 3：使用 Node.js 取得實際路徑

```node
node -e "console.log(require.resolve('env-bool'))"
# Output: D:\project\node_modules\.pnpm\env-bool@2.0.2\node_modules\env-bool\dist\index.cjs
```

---

## 更新日誌

| 日期 | 描述 |
|------|------|
| 2026-04-09 | 初始版本 |