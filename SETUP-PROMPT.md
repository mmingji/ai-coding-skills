# AI 引导安装与本机本地化提示词（独立使用 `ai-coding-skills` 推荐）

> **用途**：克隆本仓库后，无论你是否同时使用 `ai-coding-starter-kit`，都可以将下方「提示词正文」整段复制发送给你的 AI 编程工具（只需替换 `<你的 ai-coding-skills 目录>`）。
>
> AI 会先只读探测你的本机环境，再把选中的技能干净安装到本机技能目录，**只对本机安装副本做本地化改写**（实填 `safe-delete` 脚本真实路径、按当前系统精简无关 Shell 提示），实跑验证回收站可用性；如果你**未搭配 `ai-coding-starter-kit`**，还会按你确认结果在现有全局规约里增量追加 2 至 4 行轻量触发钩子，**绝不覆盖你原有规则，也绝不修改本仓库源码**。

---

## 提示词正文（复制以下全部内容发给 AI）

请帮我把 `<你的 ai-coding-skills 目录>/skills/` 下的技能安装并本地化适配到本机。请严格按以下五步推进，**第一步和第二步只读不改文件，等我确认后再执行第三步及后续动作**：

### 第一步：只读探测本机环境（实测不猜测）

请通过只读命令核查并向我汇报：
1. **操作系统与默认终端**：当前系统（Windows / macOS / Linux）与默认 Shell（如 Windows PowerShell 5.1、PowerShell 7、zsh、bash）；
2. **前置运行环境**：
   - 核对 `node -v`（`safe-delete` 需要 Node.js `>= 18`）与 `git --version`；
   - 若为 Linux，检查 `gio` 命令是否可用（`safe-delete` 依赖 `gio trash` 移入回收站）；
3. **目标技能目录现状**：检查全局技能目录（默认 `~/.agents/skills/`，Windows 为 `%USERPROFILE%\.agents\skills\`；DSH 亦检查 `~/.dsh/skills/`）是否已有旧版同名技能或异常嵌套副本；
4. **现有全局规约文件探测**：检查本机是否已有全局规则文件（如 `~/.gemini/AGENTS.md`、`~/.dsh/AGENTS.md`、`~/.claude/CLAUDE.md`、`~/.codex/AGENTS.md` 等），并粗看里面是否已包含 `safe-delete`、`ui-proposal-visuals`、`ui-copy-trim` 或 `session-handoff` 的常驻触发约定（判断是否搭配了 `ai-coding-starter-kit`）。

### 第二步：一次性极简确认（完成后停下等我答复）

基于第一步实测结果，一次性只问我以下 4 项（每项给出推荐默认）：
1. **安装范围**：安装全部 9 项技能（推荐：4 项规则联动自动触发 + 5 项 `mx-*` 仅手动触发），还是只勾选其中几项？（注：`mx-cleanup` 与 `mx-noprose` 的第二拍删文件依赖 `safe-delete`）
2. **安装位置**：安装到全局技能目录（推荐，跨项目生效）还是仅当前某个项目的 `.agents/skills/`？
3. **可选本地偏好**：若安装 `mx-backup`，是否希望在本机副本里写入一个常用的本地备份根目录（如 `D:\Backups\git` 或 `~/Backups/git`），还是每次运行时临时指定？
4. **常驻触发钩子（仅在我未配置 `ai-coding-starter-kit` 且全局规约尚无相关条款时询问）**：因为 Skills 采用按需加载，是否允许你在我现有的全局规则文件末尾**增量追加**下面这 4 行轻量钩子（绝不覆写我原有条款）？
   - **文件与目录删除红线**：删除既有源码、正式测试、用户文件或来源不明文件前须先列清单获确认；禁止裸用 `Remove-Item`/`rm`/`del`/`rd`，所有删除统一调用全局 `safe-delete` 技能经回收站与熔断执行。
   - **界面方案按体量带图（推荐）**：涉及界面、配色、图标、组件或布局的优化与改版方案，统一调用全局 `ui-proposal-visuals` 技能按改动体量附可视化对比图或交互原型，不只给纯文字（**若当前为启用 `open-artifacts` 插件的 DSH**：写入 `~/.dsh/AGENTS.md` 时建议细化为“先按 `ui-proposal-visuals` 定体量与对比内容，再由 `open-artifacts` 画板承载呈现，L1 同时在正文附 `snapshot` 截图”，避免两套技能路由抢跑）。
   - **界面文案与测试断言（推荐）**：界面只写操作者当下需要的字段、数值、状态、校验提示与不可逆操作后果，不写实现口径、数据来源、只读/保存机制或演示边界长句（演示环境最多留一处短标识，详细边界只写文档）；自动化测试断言交互行为与数据结果，不逐字锁定解释性长文案（存量界面文案瘦身与逐条审查统一调用全局 `ui-copy-trim` 技能）。
   - **会话交接提醒（可选）**：阶段收口、上下文变重/已压缩或单轮反复返工时，收尾后主动询问是否调用全局 `session-handoff` 技能生成新会话开场白。

### 第三步：干净安装并仅本地化本机副本（绝不改动本仓库源码）

收到我确认后执行：
1. **零嵌套覆盖安装**：按相对路径逐文件复制到目标技能目录（Windows PowerShell 禁止直接对已存在目标目录执行裸 `Copy-Item <srcDir> <destDir> -Recurse`，防止产生 `safe-delete\safe-delete\` 二级嵌套；若发现历史嵌套旧目录先征得我确认再经 `safe-delete` 清理）。
2. **仅修改本机安装副本的本地化项**（绝不修改 `<你的 ai-coding-skills 目录>` 仓库源码）：
   - `safe-delete/SKILL.md`：把 `<SKILL_DIR>` 与多平台路径括号说明全部替换为本机真实的 `safe-delete.mjs` 绝对路径，确保后续调用零歧义；
   - `mx-backup/SKILL.md` 与 `session-handoff/SKILL.md`：按本机真实操作系统与 Shell 精简无关系统的终端语法提醒（若我指定了常用备份目录，一并写入 `mx-backup/SKILL.md` 本地副本）；
   - `mx-audit`、`mx-cleanup`、`mx-swagger`、`mx-noprose`、`ui-proposal-visuals`、`ui-copy-trim` 保持原样即可（若探测到历史遗留的旧名目录 `local-git-backup`/`interaction-audit`/`project-cleanup`/`api-integration`/`mx-api`，先列清单经我确认后再通过 `safe-delete` 移入回收站，避免新旧并存重复）。

### 第四步：增量写入常驻钩子（仅在我确认后执行）

若我在第二步确认需要追加常驻钩子，先向我展示目标文件路径与拟追加的 2 至 4 行精确文本，再以 UTF-8 无 BOM 编码**增量追加**到该文件末尾（严禁改动或删除我原有的全局规则）。

### 第五步：实跑验证与汇报

1. 若安装了 `safe-delete`，直接运行本机安装副本自带的回归测试验证熔断与操作系统回收站全部真实可用：
   ```bash
   node "<本机真实 safe-delete 目录>/scripts/safe-delete.test.mjs"
   ```
2. 如实汇报：已安装技能目录清单、本机副本本地化改动点、全局钩子追加情况、测试命令与通过/失败/跳过数（须确认 0 失败 0 跳过），并提醒我新开一个空白会话确认新技能已能被自动发现。
