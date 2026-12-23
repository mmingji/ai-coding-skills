---
name: mx-backup
description: 仅限用户显式点名调用（如 /mx-backup 或明确要求运行 mx-backup）：本地备份、打包或归档 Git 项目，校验工作区后用 git bundle 打包完整历史，并盘点 .gitignore 素材与敏感文件加密提醒；常规 git commit、状态查看或日常开发切勿自动触发。
disable-model-invocation: true
---

# 本地 Git 项目打包与素材盘点流程

适用纯本地或无远端推送需求的 Git 仓库备份；全程只读核查、不推远端、不泄露凭据。

## 一、前置校验

1. **核对仓库基线**：运行 `git rev-parse --is-inside-work-tree` 与 `git rev-parse --short HEAD`，记录项目名、分支与最新提交。
2. **检查未提交改动（阻塞）**：运行 `git status --short --branch`；若工作区不洁净则暂停，列出全部改动并让用户二选一：① 先提交再打包（推荐）；② 仅打包已提交历史（明示未提交改动与未跟踪文件不入 `.bundle`）。
3. **核对备份目录**：禁止存放在当前仓库内（防循环打包）；目录不存在时创建；默认命名 `<项目名>-YYYYMMDD-HHmmss.bundle`（防覆盖）。

## 二、Git 历史打包与校验

1. 空仓库无提交时中止提示；执行 `git bundle create "<目标目录>/<项目名>-YYYYMMDD-HHmmss.bundle" --all`。
2. 立即执行 `git bundle verify "<bundle路径>"`，确认退出码 `0` 且输出含 `is okay`；核对体积与分支/HEAD，校验失败即报错停止不交付。
3. 汇报附还原命令：`git clone "<bundle绝对路径>" <恢复目录名>`。

## 三、盘点 `.gitignore` 本地文件（三类分列）

结合 `.gitignore`、`git status --ignored --short` 与实际磁盘扫描（实测文件数与占用体积），按三类汇报：

1. **需单独同步的不可再生素材**（原始音视频、图片/扫描件、无损母带、手工草稿、独立数据快照等）：逐项列路径、文件数、大小与总体积；**未经明确要求不擅自拷贝大文件**（若要求代拷贝，须先复述源/目标路径与总大小并核对目标盘剩余空间）。
2. **跳过（可重建）目录与缓存**（`node_modules/`、`.venv/`、`venv/`、`__pycache__/`、`dist/`、`build/`、`.next/`、`.nuxt/`、`out/`、`target/`、`coverage/`、`.cache/`、`.turbo/`、`tmp/`、IDE 缓存及脚本派生目录）：写明原因与重建命令（如 `npm install`）。
3. **敏感文件与商业凭证**（`.env`、`.env.*` 除 `.env.example`、`*.pem`/`*.key`/`*.p12`/`*.pfx`/`*.crt`/`*secret*`/`*token*`/`*credential*`、本地密钥配置与商业授权目录）：**严禁读取打印明文，严禁明文混入普通备份目录**，提醒单独 AES-256 加密归档（含加密文件名）或存入密码管理器。

## 四、执行约束与终端兼容

- **纯本地原则**：绝不执行 `git push` 或改写历史操作（`reset --hard`、`clean -fd`、`rebase`）。
- **语法兼容**：含空格或中文路径均加双引号；遵循当前终端语法（Windows PowerShell 5.1 下禁用 `&&`/`||`，改用 `;` 并检查 `$LASTEXITCODE`）。
- **如实汇报**：明确区分已校验 `.bundle`、未拷贝仅盘点素材与敏感文件加密提醒，不虚构未扫描数据。
