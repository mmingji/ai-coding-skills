# 贡献指南（Contributing）

欢迎提交 Issue 或 Pull Request 一起完善 `ai-coding-skills`！

## 核心原则

1. **按需加载与精炼边界**：每个技能放置于 `skills/<skill-name>/SKILL.md`，保持高信号密度、明确读写权限边界，不与 `ai-coding-starter-kit` 的全局常驻 `AGENTS.md` 重复或冲突，也不绑定特定业务或私有项目。
2. **`safe-delete` 安全底线（不可突破）**：
   - **永不静默降级为永久删除**：任何操作系统分支在缺少回收站能力时都必须直接报错退出（非 0 退出码），禁止回退为 `fs.rmSync`、`Remove-Item` 或 `rm -rf`。
   - **零外部依赖**：`skills/safe-delete/scripts/safe-delete.mjs` 仅使用 Node.js 内置模块与系统自带回收站能力，便于单目录拷贝即用。
3. **验证 0 失败 0 跳过**：新增或修改技能、脚本后，须补充对应测试并确保 `npm test` 全部通过。

## 本地验证

```bash
# 运行技能元数据校验与 safe-delete 完整回归测试（含 Windows 真实回收站实测）
npm test
```

## 提交规范

- 保持改动聚焦，一个可验证单元一次提交，中文说明改了什么与为什么。
- 涉及技能清单、默认阈值、权限边界或命令行用法变更时，同步更新对应 `SKILL.md`、`README.md` 与 `README.en.md`。
