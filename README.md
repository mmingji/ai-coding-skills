# ai-coding-skills

<p align="left">
  <strong>简体中文</strong> | <a href="./README.en.md">English</a>
</p>

<p align="left">
  <a href="https://github.com/mmingji/ai-coding-skills/actions/workflows/test.yml"><img src="https://github.com/mmingji/ai-coding-skills/actions/workflows/test.yml/badge.svg" alt="Tests"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/Skills-9%20Modular-blue.svg" alt="9 Modular Skills">
  <img src="https://img.shields.io/badge/Node.js-%3E%3D18%20(safe--delete)-brightgreen.svg" alt="Node.js >= 18">
  <img src="https://img.shields.io/badge/Dependencies-0-success.svg" alt="Zero Dependencies">
  <img src="https://img.shields.io/badge/Compatible-Antigravity%20%7C%20DSH%20%7C%20Claude%20Code%20%7C%20Codex%20%7C%20Cursor-blueviolet.svg" alt="Cross-Agent Compatible">
</p>

一套**跨 AI 编程 Agent 通用的按需技能合集（Agent Skills）**，作为 [ai-coding-starter-kit](https://github.com/mmingji/ai-coding-starter-kit) 四层架构中的**第二层（按需加载层）**独立维护。

涵盖安全删除守护脚本（工作区围栏 + 6 道硬熔断 + 校验令牌 + 系统回收站）、纯本地 Git 归档备份、双轨只读交互巡检、两拍全项目清理、上游接口对接调研、规则代码化与指令瘦身、标准五段式会话交接开场白、按改动体量分级出图的界面方案可视化提案，以及界面文案瘦身与存量两拍审查。

兼容 **Antigravity、DSH（DeepSeek Harness）、Claude Code、Codex、Cursor** 等所有支持标准 `skills/<skill-name>/SKILL.md` 规范的开发工具。

---

## 为什么采用独立的按需 Skills 仓库？

主流 AI 编程工具对 Skills 遵循 **Progressive Disclosure（渐进式披露）** 机制：每轮会话默认仅扫描各技能 `SKILL.md` 头部的 `name` 与一句 `description`，只有命中对应场景时才读取完整正文。

将带脚本工具与低频长流程收口到独立合集仓库后：
- 全局常驻规约 `AGENTS.md` 得以保持极简聚焦，核心安全红线不被低频细则稀释；
- 克隆本仓库一次，即可离线装齐全部 9 项跨项目技能（含零依赖安全删除脚本），无需跨多个仓库拼装。

---

## 全部 9 项技能清单

按触发机制分为两类：**4 项规则联动自动触发技能**（日常由全局 `AGENTS.md` 或场景自动兜底）与 **5 项 `mx-*` 仅手动触发技能**（统一 `mx-` 前缀便于斜杠补全，头部均设 `disable-model-invocation: true` 并在描述写明反向防误触边界，仅显式点名调用）。

| Skill 名称 | 触发方式 | 权限属性 | 核心能力与边界 | 典型触发场景 | 直达文件 |
| --- | --- | --- | --- | --- | --- |
| `safe-delete` | 自动触发（规则绑定） | 写操作（回收站 + 6 道硬熔断） | 零依赖 Node.js 守护脚本（`plan` / `apply` / `trash`），强制工作区围栏、防软链穿透、保护 `.git`/`.env`/密钥并送入操作系统回收站，无回收站接口时直接中止绝不永久删除 | 任意文件或目录删除时强制触发 | [`SKILL.md`](./skills/safe-delete/SKILL.md) · [`safe-delete.mjs`](./skills/safe-delete/scripts/safe-delete.mjs) |
| `session-handoff` | 自动触发（规则绑定） | **严格只读** | **会话交接开场白**：实测核对相关仓库路径、分支、最新提交与洁净度，输出简洁可粘贴的标准五段式新会话开场白 | 长会话收口、上下文变重或跨天切主题 | [`SKILL.md`](./skills/session-handoff/SKILL.md) |
| `ui-proposal-visuals` | 自动触发（规则绑定） | **只读调研 + 可视化提案** | **界面方案按体量分级出图**：按 L1 局部微调（紧凑局部对比卡，含放大与 1:1 实景；非内嵌画板/独立页交付时正文附对比截图）/ L2 页面级改造（多方案完整设备屏展板）/ L3 体系级重构（可交互多页完整原型）出图供拍板，明确精准 HTML+CSS+SVG 与生图边界，拍板前不改业务代码 | 任意界面、配色、图标、布局优化或 UI 重构提案时 | [`SKILL.md`](./skills/ui-proposal-visuals/SKILL.md) |
| `ui-copy-trim` | 自动触发（规则绑定） | 两拍读写审查（改前须确认） | **界面文案瘦身与审查**：内置界面文案 8 条删减准则（直接命名动作、不写实现口径/后台机制与验收指标目标值、只留关键不可逆后果、不复读标题、用控件替代说明段落等）；存量清理走第一拍只读扫描输出「改前/改后」Markdown 对照表（删整块说明容器或影响留白时按需联动 `ui-proposal-visuals` 附对比图）与受影响测试清单，确认后第二拍最小改动落地并将脆弱字面断言迁移为行为与数据结果断言 | 编写/改版 UI 文案、存量说明文字瘦身或解耦文案脆弱断言时 | [`SKILL.md`](./skills/ui-copy-trim/SKILL.md) |
| `mx-backup` | **仅手动触发**（`/mx-backup`） | 只读核查 + 打包归档 | 校验工作区洁净度后用 `git bundle` 打包完整提交历史并 `verify` 校验，同时盘点 `.gitignore` 中的不可再生素材、可重建缓存与需加密敏感文件 | 阶段归档、迁移或本地冷备份 | [`SKILL.md`](./skills/mx-backup/SKILL.md) |
| `mx-audit` | **仅手动触发**（`/mx-audit`） | **严格只读** | **双轨只读全盘交互巡检（分开汇报、不改代码）**：<br>① **轨道 A（存量排雷）**：按用户多步路径源码取证查状态联动、残留、三态分离、时区、取消回滚与并发，P0/P1/P2 分级附源码依据；<br>② **轨道 B（脱离现状的业务场景与体验缺口审视）**：结合项目行业背景与领域惯例，沿「首次上手 → 日常高频 → 长期留存」从 6 个维度单列遗漏业务场景与体验缺口及改动量级（小/中/大），仅提醒供拍板 | 核心功能跑通后、提测前或评估体验断层 | [`SKILL.md`](./skills/mx-audit/SKILL.md) |
| `mx-cleanup` | **仅手动触发**（`/mx-cleanup`） | 两拍读写清理（删文件须确认） | **全项目扫一遍**：第一拍只读扫描无用文件、死代码、过时/重复/失真注释、乱码、常规项目文档与停更过程台账并分级汇报；第二拍确认后经 `safe-delete` 清理并实跑全套验证（面向 AI 规则代码化下沉请用 `/mx-noprose`） | 大重构收尾、阶段合并或清理代码债 | [`SKILL.md`](./skills/mx-cleanup/SKILL.md) |
| `mx-swagger` | **仅手动触发**（`/mx-swagger`） | 只读调研 + 建档 | **上游对接与调研**：适用于 Swagger / OpenAPI 及各类第三方接口文档包；全量通扫上游文档（禁猜名检索冒充全量，无关模块只记目录不通读）、修订溯源、维护四类差异对照表（双方都有 / 上游有我方未接 / 我方有上游没有 / 都没有）并定期瘦身《对接说明》 | 接入第三方 API 或上游对接包更新 | [`SKILL.md`](./skills/mx-swagger/SKILL.md) |
| `mx-noprose` | **仅手动触发**（`/mx-noprose`） | 两拍读写治理（先守护再删文） | **规则代码化与指令瘦身**：盘点 `AGENTS.md` / Skills / `docs/**` 等给 AI 看的非结构化文本，将可机械校验的规则下沉为类型、Lint、静态守护测试或校验脚本并做红灯负向验证，清理重复废话与停更过程台账，去双写并把人类决策留档移出 AI 热路径（常规源码清理请用 `/mx-cleanup`） | 规则文档膨胀、教训反复重说或治理 AI 上下文热路径 | [`SKILL.md`](./skills/mx-noprose/SKILL.md) |

---

## 快速安装

使用 `safe-delete` 脚本需本机已安装 **Node.js `>= 18`**（零第三方 npm 依赖）；其余 8 项为纯 Markdown 工作流，无运行时依赖。

### 1. 克隆本仓库

```bash
git clone https://github.com/mmingji/ai-coding-skills.git
cd ai-coding-skills
```

### 2. 安装到本地技能目录（两种方式任选）

#### 方式一：AI 自动引导安装与本机本地化（推荐，尤其适合单独使用本仓库）

直接复制 [`SETUP-PROMPT.md`](./SETUP-PROMPT.md) 中的提示词发送给你的 AI 编程工具（替换 `<你的 ai-coding-skills 目录>`）。AI 会自动完成：
- 只读探测本机 OS/Shell、`node -v`、回收站前置环境与现有全局规则文件；
- 干净安装你勾选的技能（零嵌套），并**只在本机安装副本中**将 `safe-delete/SKILL.md` 的 `<SKILL_DIR>` 替换为真实绝对路径、精简无关系统的终端提示（不改本仓库源码）；
- 实跑本机 `safe-delete.test.mjs` 验证回收站真正可用；
- **若你未搭配 `ai-coding-starter-kit`**：经你确认后，在你现有全局规则文件（如 `~/.gemini/AGENTS.md`、`~/.dsh/AGENTS.md`、`~/.claude/CLAUDE.md` 或 `~/.codex/AGENTS.md`）末尾增量追加 2 至 4 行轻量常驻钩子（不覆盖原规则）。

#### 方式二：手动命令行复制

将 `skills/` 下的全部或所需子目录复制到对应 Agent 的技能发现目录即可自动生效：
- **全局生效（推荐）**：`~/.agents/skills/`（Windows 为 `%USERPROFILE%\.agents\skills\`，Antigravity、DSH 等主流工具均直接自动发现；DSH 亦支持 `~/.dsh/skills/`）
- **单项目生效**：`<你的项目根目录>/.agents/skills/`（DSH 亦支持 `<项目根目录>/.dsh/skills/`）

**Windows (PowerShell) 一键安装 / 安全升级全部 9 项到全局**（逐文件按相对路径写入，重复运行升级也不会产生 `safe-delete\safe-delete\` 二级嵌套）：

```powershell
$src = (Resolve-Path ".\skills").Path
$dest = "$env:USERPROFILE\.agents\skills"
Get-ChildItem -LiteralPath $src -File -Recurse | ForEach-Object {
  $rel = $_.FullName.Substring($src.Length + 1)
  $targetFile = Join-Path $dest $rel
  New-Item -ItemType Directory -Path (Split-Path $targetFile -Parent) -Force | Out-Null
  Copy-Item -LiteralPath $_.FullName -Destination $targetFile -Force
}
```

**macOS / Linux 一键安装 / 升级全部 9 项到全局：**

```bash
mkdir -p "$HOME/.agents/skills"
cp -R ./skills/* "$HOME/.agents/skills/"
```

> 若只需按需安装某一项（例如仅安装 `safe-delete`），只复制对应的单个子目录内容即可（如 `skills/safe-delete/` → `~/.agents/skills/safe-delete/`）；Windows 更新已有技能目录时同样建议按文件覆盖，避免 PowerShell `Copy-Item -Recurse` 产生嵌套子目录。

### 3. 强烈建议：在全局 `AGENTS.md` 中保留四条轻量触发钩子

因为 Skills 采用渐进式按需加载，5 项重型阶段任务已收敛为 `mx-*` **仅手动触发**（敲 `/mx` 即可按需显式点名：`mx-backup`、`mx-audit`、`mx-cleanup`、`mx-swagger`、`mx-noprose`）；而另外四类属于**需要 AI 主动遵守或主动提醒**的行为，建议在全局规约文件（如 `~/.gemini/AGENTS.md`、`~/.dsh/AGENTS.md`、`~/.claude/CLAUDE.md` 或 `~/.codex/AGENTS.md`）中保留简短常驻钩子：

1. **强制拉起 `safe-delete`**：明确所有文件与目录删除均须经全局 `safe-delete` 技能走回收站与熔断执行（禁裸用 `Remove-Item`/`rm`/`del`/`rd`）；
2. **界面方案必带图（`ui-proposal-visuals`）**：涉及界面、配色、图标、组件或布局的优化与改版方案，统一按改动体量附可视化对比图或交互原型，不只给纯文字（若在启用 `open-artifacts` 插件的 DSH 中使用，建议在 `~/.dsh/AGENTS.md` 写明“先按 `ui-proposal-visuals` 定体量与内容，再由 `open-artifacts` 画板承载呈现，L1 同时在正文附 `snapshot` 截图”，避免两套技能路由抢跑）；
3. **界面文案极简与测试解耦（`ui-copy-trim`）**：明确界面只写操作者当下需要的字段、数值、状态、校验提示与不可逆后果，不写实现口径与演示边界长句；测试断言交互行为与数据结果，不逐字锁定解释性长文案，存量清理统一调用 `ui-copy-trim`；
4. **主动提醒切换新会话（可选）**：若希望 AI 在阶段收口、上下文压缩或反复返工时主动询问是否生成交接稿，可在全局规约保留一行极简触发句指向 `session-handoff`。

完整的常驻规约模板请参阅配套仓库：[ai-coding-starter-kit · templates/AGENTS.md](https://github.com/mmingji/ai-coding-starter-kit/blob/main/templates/AGENTS.md)。

---

## 核心工具详解：`safe-delete` 安全删除守护脚本

![safe-delete 安全删除与熔断流程图](./assets/safe-delete-flow.png)

### 三种运行模式与默认熔断阈值

| 模式 | 适用场景 | 确认与校验机制 | 默认上限 | 能否跳过保护清单 |
| --- | --- | --- | --- | --- |
| `plan` | 既有源码、正式测试、用户文件、来源不明文件、大批量清理 | **只读预演，输出真实绝对路径清单与 8 位 SHA-256 校验令牌** | `50` 条目 / `100 MB`（可显式放宽） | 仅人工确认后传 `--allow-protected`（`.git` 永不可跳过） |
| `apply` | 用户确认后零改写原样执行 `plan` 固化清单 | **凭 `--plan` + `--token` 执行（15 分钟有效）** | 继承已确认计划并在执行前二次复核 | 继承已确认计划 |
| `trash` | 豁免确认的少量本轮 AI 自建临时脚本与临时构建/测试产物 | 免打断确认，但**跑满全部 6 道硬熔断并进回收站** | `20` 条目 / `20 MB`（超限自动拒删转 `plan`） | **严格禁止** |

### 6 道内置硬熔断（任一条触发即中止退出，0 文件被删）

1. **禁空路径与危险根黑名单**：空路径、`.`、`..`、盘符根（`C:\`、`D:\`、`/`）、UNC 网络根、系统目录及用户主目录一律拒绝；且禁止将其设为 `--root`。
2. **强制 `--root` 工作区围栏**：解析父目录真实路径（`realpath`）后必须严格位于 `--root` 内部，且禁止删除 `--root` 本身。
3. **禁用通配符参数**：参数字面含 `*` 或 `?` 直接拦截，杜绝 Shell 误展开。
4. **符号链接 / 目录联接穿透拦截**：`lstat` 递归检测目标及子项，发现任何符号链接或目录联接立即拦截报错。
5. **高危资产保护黑名单**：`.git` 绝对拒删；默认保护 `.env`/`.env.*`（放行 `.env.example` 等模板）、私钥/凭据文件及项目根可选 `.safe-delete-protect` 清单（模板见 [`skills/safe-delete/.safe-delete-protect.example`](./skills/safe-delete/.safe-delete-protect.example)）。
6. **数量与体积早停熔断 + 强制回收站**：扫描超限立即早停；执行阶段强制调用操作系统回收站接口，无回收站能力直接报错中止，**绝不降级永久删除**。

### 命令行示例

以下 `<SKILL_DIR>` 代表本机安装后的 `safe-delete` 目录（例如 `%USERPROFILE%\.agents\skills\safe-delete` 或 `~/.agents/skills/safe-delete`）：

```bash
# 1. 两阶段确认删除（plan -> 人工确认 -> apply）
node "<SKILL_DIR>/scripts/safe-delete.mjs" plan --root "<项目根目录>" -- "tmp/old.txt" "drafts/unused-dir"
node "<SKILL_DIR>/scripts/safe-delete.mjs" apply --plan "<plan输出路径>" --token "<8位令牌>"

# 2. 少量 AI 临时文件快捷移入回收站（trash）
node "<SKILL_DIR>/scripts/safe-delete.mjs" trash --root "<项目根目录>" -- "scratch/probe.mjs"
```

### 平台支持与测试验证

| 平台 | 回收站实现 | 状态 |
| --- | --- | --- |
| Windows | `.NET Microsoft.VisualBasic.FileIO.FileSystem`（`SendToRecycleBin`，Base64 命令 + UTF-8 JSON 防中文乱码与注入） | 已完整实测（含 GitHub Actions CI） |
| macOS | 优先系统内置 `/usr/bin/trash -s`，旧版 macOS 自动经 `osascript` 调用原生 `Foundation` `NSFileManager` 移入废纸篓（零 Finder 授权弹窗） | 已纳入 GitHub Actions macOS CI 自动实测 |
| Linux | `gio trash`（依赖 GLib `gio`，缺失时报错中止不永久删） | 已内置实现 |

运行全套自动化校验（技能元数据与契约校验 + `safe-delete` 全部熔断与真实回收站回归测试，无需安装任何 npm 依赖）：

```bash
npm test
```

---

## 其他核心技能执行流程图

### 1. `mx-audit`：双轨只读交互巡检（仅手动触发）

![mx-audit 双轨只读交互巡检流程图](./assets/mx-audit-flow.png)

### 2. `mx-cleanup`：两拍全项目清理（仅手动触发）

![mx-cleanup 两拍全项目清理流程图](./assets/mx-cleanup-flow.png)

### 3. `mx-swagger`：上游对接与调研（仅手动触发）

![mx-swagger 上游对接与调研流程图](./assets/mx-swagger-flow.png)

### 4. `mx-noprose`：规则代码化与指令瘦身（仅手动触发）

![mx-noprose 规则代码化与指令瘦身流程图](./assets/mx-noprose-flow.png)

### 5. `mx-backup` 与 `session-handoff`：只读归档与交接

![mx-backup 与 session-handoff 只读归档与交接流程图](./assets/backup-handoff-flow.png)

### 6. `ui-proposal-visuals`：界面方案按体量分级出图

![ui-proposal-visuals 界面方案按体量分级出图流程图](./assets/ui-proposal-visuals-flow.png)

### 7. `ui-copy-trim`：界面文案瘦身与审查

![ui-copy-trim 界面文案瘦身与审查流程图](./assets/ui-copy-trim-flow.png)

---

## 仓库目录组织

![ai-coding-skills 仓库目录组织与技能结构图](./assets/repo-layout.png)

## 配套项目

- **[ai-coding-starter-kit](https://github.com/mmingji/ai-coding-starter-kit)**：四层模块化 AI 辅助开发起手套件（精简常驻全局规约 `AGENTS.md`、轻量化两拍启动开场白模板、精简架构决策母版、GUI 界面规范模板与按形态查阅的工程避坑清单）。

## License

[MIT](./LICENSE) © 2026 mmingji
