# 更新日志（Changelog）

本文件记录 `ai-coding-skills` 的主要版本演进。

## [2.1.2] - 2026-12-25

### 修复与改进
- **对齐多技能细节口径与分工边界**：
  - `skills/ui-copy-trim/SKILL.md` 第 2 条补入“验收指标/目标值（如「要求 ≥N / 目标 N」）不上界面”，与 `ai-coding-starter-kit`《界面规范》二-3 严格一致；
  - `skills/mx-cleanup/SKILL.md` 一-3 补回“重复注释”清理，并与 `skills/mx-noprose/SKILL.md` 互相写明分工边界（源码债与常规项目文档清理走 `/mx-cleanup`，面向 AI 规则/技能的代码化下沉与热路径瘦身走 `/mx-noprose`）；
  - `skills/mx-swagger/SKILL.md` 首句明确覆盖 Swagger / OpenAPI 规范文件及各类第三方接口文档包，并在一-2 明确无关模块只记目录、不必通读全文；
  - `skills/mx-audit/SKILL.md` 前置第 1 条补充纯无界面后端服务的走查侧重点说明。
- **同步流程图与双语文档**：重绘 2560px 高清流程图 `assets/mx-cleanup-flow.png`（同步补齐“重复注释”与停更/已冻结过程台账盘点），并同步更新双语 README 与 `package.json`（升级至 `2.1.2`）。

## [2.1.1] - 2026-12-24

### 修复与改进
- **修复 GitHub Actions CI 告警与 macOS 队列超时问题（`.github/workflows/test.yml`）**：将 `actions/checkout` 与 `actions/setup-node` 统一升级至 `@v7`（消除 Node.js 20 废弃告警），新增 `workflow_dispatch` 手动触发入口；Windows 测试矩阵升级为 Node `[22, 24]`，macOS 改为单实例 Node `22` 以降低托管 ARM64 节点容量紧张时的排队超时取消概率。
- **补强 `mx-cleanup` 文档清理口径**：在 `skills/mx-cleanup/SKILL.md` 第 4 维与双语 README 中明确纳入“识别已被 `git log` 或自动化测试替代的停更/已冻结过程台账，列入拟删除清单待拍板”。

## [2.1.0] - 2026-12-24

### 新增与变更
- **新增第 9 项跨 Agent 通用技能 `skills/mx-noprose/`（仅手动触发）**：面向 AI 规则、技能与工程规范文档的代码化下沉与指令瘦身。支持通配扫描各主流 Agent 载体（`AGENTS.md`/`CLAUDE.md`/`.agents/skills/**`/`.dsh/skills/**`/`.cursor/rules/**`/`docs/**` 等），采用「第一拍只读盘点四分类（冗余可删与停更过程台账 / 下沉为代码守护 / 去双写与分层留存 / 移出 AI 热路径保护人类决策记忆）→ 第二拍先落守护并做红灯负向验证再删重复说教与安全删除 → 可选轻量对照抽检」的跨 Agent 安全工作流。
- **重命名 `mx-api` → `mx-swagger`**：语义更贴合接口文档全量盘点与修订溯源场景，保持 `disable-model-invocation: true` 与反向防误触描述不变；同步将流程图更名重绘为 `assets/mx-swagger-flow.png`。
- **同步视觉资产、双语文档与契约测试**：新增 2560px 高清流程图 `assets/mx-noprose-flow.png`、重绘 `assets/mx-swagger-flow.png` 与 v2.1 `assets/repo-layout.png`（4 自动 + 5 `mx-*` 手动共 9 项技能）；更新 `scripts/validate-skills.test.mjs`、`package.json`（升级至 `2.1.0`）、双语 README、`SETUP-PROMPT.md` 及 Issue 模板。

## [2.0.0] - 2026-12-23

### 变更与破坏性更新（技能触发分层与 `mx-*` 重命名）
- **将 4 项重型低频工作流统一收口为 `mx-*` 前缀并改为仅手动触发**：
  - `local-git-backup` → **`mx-backup`**
  - `interaction-audit` → **`mx-audit`**
  - `project-cleanup` → **`mx-cleanup`**
  - `api-integration` → **`mx-api`**
  - 4 项技能头部统一新增 `disable-model-invocation: true`（在支持该字段的客户端如 DSH / Claude Code / Cursor 中不注入自动发现索引，敲 `/mx` 即可快速补全显式点名），同时在 `description` 开头明确「仅限用户显式点名调用」并补充反向排除边界，大幅降低在 Antigravity 等不原生拦截该字段客户端中的日常误触率。
- **保留 4 项规则联动技能自动触发与原名**：`safe-delete`、`session-handoff`、`ui-proposal-visuals`、`ui-copy-trim` 保持原名且不加 `disable-model-invocation`，继续与全局 `AGENTS.md` 自动兜底联动。
- **同步资产、文档与自动化契约校验**：重命名 3 张流程图文件（`mx-audit-flow.png`、`mx-cleanup-flow.png`、`mx-api-flow.png`），重绘全部 5 张受影响 2560px 高清图（含 `backup-handoff-flow.png` 与 `repo-layout.png`）；升级 `scripts/validate-skills.test.mjs` 自动断言 4 项 `mx-*` 技能必须带 `disable-model-invocation: true` 且 4 项自动技能不得误加该开关；同步更新双语 README、`SETUP-PROMPT.md`（含旧名目录迁移提醒）、`package.json`（升级至 `2.0.0`）及 Issue 模板。

## [1.3.0] - 2026-12-21

### 新增与改进
- **新增第 8 项按需技能 `skills/ui-copy-trim/`**：面向界面微文案精简与存量文案治理，提供 8 条删减准则（直接命名动作、不写实现口径与后台机制、只留关键不可逆后果、不解释可逆操作与控件常识、不复读标题与模块清单、用控件替代操作指导、空态与异常态克制留短句、依靠视觉层级替代大段说明）、保留边界以及存量两拍审查流程（第一拍只读扫描输出「改前/改后」Markdown 对照表——涉及删整块说明容器或改变版面留白时按需联动 `ui-proposal-visuals` 附对比图——并盘点受影响测试断言，第二拍确认后最小改动落地并将脆弱字面断言迁移为行为与数据结果断言）。
- 同步更新双语 `README.md` / `README.en.md`、`SETUP-PROMPT.md`（纳入 `ui-copy-trim` 安装范围与界面文案/测试解耦常驻钩子指引）、`package.json`（升级至 `1.3.0`）及 `scripts/validate-skills.test.mjs` 自动化契约校验。
- **补齐第 8 项技能视觉流程图并重绘仓库结构图**：新增同风格 2560px 高清流程图 `assets/ui-copy-trim-flow.png` 并纳入双语 README 与资产自动校验；重绘 `assets/repo-layout.png`（v1.3，同步展示全部 8 项技能子目录、8 张视觉图集及 `interaction-audit` 最新轨道 B 描述）。

## [1.2.1] - 2026-12-20

### 修复与改进
- **修复 `safe-delete` 在 macOS 下移入废纸篓触发 Finder `-1728` 错误的问题**：
  - 优先探测并调用系统自带 `/usr/bin/trash -s`（macOS 14/15+，遇错立即中止、零 Finder 权限弹窗）；
  - 旧版 macOS 自动回退至 `osascript` 调用原生 Cocoa `Foundation` `NSFileManager`（`trashItemAtURL:resultingItemURL:error:`），彻底摆脱 Finder 依赖与 `-1728` / `-1743` 报错，并支持单次进程批量移入；
  - 新增跨平台 macOS 命令构造单元测试、`darwin` 专属兜底路径实测及 GitHub Actions `test-macos`（`macos-latest`）CI 矩阵。
- **完善 `interaction-audit` 轨道 B 口径与文档精炼**：
  - 轨道 B 新增首位维度「领域惯例与遗漏业务场景」（结合当前项目的行业背景与领域惯例单列「遗漏业务场景建议」），移除易反向误导 AI 的括号自约束，并补齐轨道 A 中途取消操作边界与轨道 B “仅提醒供拍板，不擅自扩范围”纪律；
  - 清理双语 README、`interaction-audit/SKILL.md`、`ui-proposal-visuals/SKILL.md` 及流程图中多余的“通用”和“脱离项目绑定”等演进期修饰语，同步重绘 2560px 高清流程图 `assets/interaction-audit-flow.png`。
- **补齐 `ui-proposal-visuals` 非内嵌环境 L1 预览截图约定与 DSH 安装提示**：明确在不支持对话内嵌 HTML 的 Agent（如 DSH 画板或本地文件环境）通过画板/独立页交付 L1 局部对比时，同时在正文附一张静态对比截图（如 `snapshot` 或无头截图）；在 `SETUP-PROMPT.md` 与双语 README 补充 DSH + `open-artifacts` 的 `~/.dsh/AGENTS.md` 串联分工提示，并同步更新流程图 `assets/ui-proposal-visuals-flow.png`。

## [1.2.0] - 2026-12-14

### 新增与改进
- **新增第 7 项通用按需技能 `skills/ui-proposal-visuals/`**：面向所有 GUI 项目的界面优化与重构提案，完全脱离具体项目绑定——要求先只读核查真实基线，再按改动体量分级出图（**L1 局部微调**出紧凑局部对比卡、**L2 页面级改造**出多方案完整设备屏展板、**L3 体系级重构**出可交互多页完整原型），明确“界面色值/布局/SVG 图标必须精准 HTML+CSS+SVG 渲染，仅非几何插画/情绪板用生图工具”的选型红线，并兼容多 Agent 交付形态（内嵌制品 / 独立展板 / 本地 HTML 与无头截图）。
- 同步更新双语 `README.md` / `README.en.md`、`SETUP-PROMPT.md`（纳入 `ui-proposal-visuals` 常驻触发钩子指引）、`package.json` 及 `scripts/validate-skills.test.mjs` 自动化契约校验。
- **补齐第 7 项技能高清视觉资产**：新增同风格 2560px 流程图 `assets/ui-proposal-visuals-flow.png` 并纳入双语 README 与资产自动校验；重绘 `assets/repo-layout.png` 同步展示全部 7 项技能子目录与 7 张视觉图集。

## [1.1.1] - 2026-12-13

### 新增与改进
- **补齐 DSH（DeepSeek Harness）兼容说明与元数据**：在双语 README 徽章/正文、`SETUP-PROMPT.md`、`package.json`（`keywords`）及 GitHub 仓库简介与 Topics 中完整补齐 DSH（`~/.dsh/AGENTS.md`、`~/.agents/skills/` 与 `~/.dsh/skills/`）。
- **统一全仓库流程图与架构图视觉风格**：新增 4 张与主流程图同风格的 2560px 高清图（`project-cleanup-flow.png`、`api-integration-flow.png`、`backup-handoff-flow.png`、`repo-layout.png`）替换全部默认 Mermaid 框图；同步修正 `safe-delete-flow.png` 标题（去除旧仓名 `agent-safe-delete`），并将全部 6 张图表纳入 `validate-skills.test.mjs` 自动化资产校验。

## [1.1.0] - 2026-12-13

### 新增与改进
- 新增 [`SETUP-PROMPT.md`](./SETUP-PROMPT.md)：面向独立下载本仓库（未搭配 `ai-coding-starter-kit`）用户的纯 AI 安装与本机本地化引导提示词，覆盖环境探测、零嵌套安装、仅本地化本机副本（实填 `safe-delete.mjs` 绝对路径与按系统精简 Shell 提醒）、增量追加 2 至 3 行全局常驻钩子与实跑 `safe-delete.test.mjs` 验证。
- 修复 `README.md` / `README.en.md` 中 Windows PowerShell 安装命令在重复升级时因 `Copy-Item -Recurse` 特性产生二级嵌套目录（如 `safe-delete\safe-delete\`）的隐患，改为幂等的按相对路径逐文件写入。
- 优化 `skills/local-git-backup/SKILL.md` 与 `skills/session-handoff/SKILL.md` 的跨平台终端表述，使开源母版保持操作系统中性。
- 扩展 `scripts/validate-skills.test.mjs`，将 `SETUP-PROMPT.md` 纳入 UTF-8 无 BOM 与内容契约自动校验。

## [1.0.0] - 2026-12-13

### 新增与整合
- 建立跨 Agent（Antigravity / Claude Code / Codex / Cursor）统一的按需技能合集仓库，采用标准 `skills/<skill-name>/` 目录布局，与 [ai-coding-starter-kit](https://github.com/mmingji/ai-coding-starter-kit) v2.0 四层架构配套。
- 整合原独立工具 `safe-delete`（零依赖 Node.js 安全删除守护脚本、6 道硬熔断、`plan`/`apply`/`trash` 校验令牌、系统回收站与回归测试）至 `skills/safe-delete/`，作为唯一权威维护源。
- 收录 `skills/local-git-backup/`（纯本地 `git bundle` 打包校验 + `.gitignore` 三类素材盘点与敏感文件加密提醒）。
- 新增 4 个从通用开发实践中抽离并升级的按需工作流技能：
  - `skills/interaction-audit/`：脱离具体项目绑定的通用双轨只读交互巡检（轨道 A 存量源码排雷 + 轨道 B 通用产品体验缺口审视）；
  - `skills/project-cleanup/`：两拍全项目清理（先只读盘点分级清单，确认后经 `safe-delete` 清理并实跑验证）；
  - `skills/api-integration/`：上游接口全量盘点、修订溯源、四类差异对照表与《对接说明》瘦身；
  - `skills/session-handoff/`：只读核实 Git 真实基线并生成标准五段式可粘贴新会话开场白。
- 新增零依赖元数据与契约校验套件 `scripts/validate-skills.test.mjs`，纳入 `npm test` 与 GitHub Actions CI；双语 README 配套 `safe-delete` 与 `interaction-audit` 高清中文流程图及其他核心工作流 Mermaid 图。
