/**
 * ai-coding-skills 仓库结构与元数据自动校验测试（零外部依赖，基于 node:test）
 *
 * 职责：
 * 1. 确保全部 9 个核心技能目录及 SKILL.md 存在且采用 UTF-8 无 BOM 编码；
 * 2. 校验每个 SKILL.md 的 YAML Frontmatter 合规，name 与目录名严格一致，description 非空；
 * 3. 校验带脚本技能 safe-delete 的运行脚本与保护样例文件完整；
 * 4. 校验关键契约（如 mx-audit 双轨只读声明、mx-* 仅手动触发契约）与文档无未替换占位符。
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const SKILLS_DIR = path.join(REPO_ROOT, "skills");

const EXPECTED_SKILLS = [
  "mx-audit",
  "mx-backup",
  "mx-cleanup",
  "mx-noprose",
  "mx-swagger",
  "safe-delete",
  "session-handoff",
  "ui-copy-trim",
  "ui-proposal-visuals",
];

const MANUAL_ONLY_SKILLS = new Set([
  "mx-audit",
  "mx-backup",
  "mx-cleanup",
  "mx-noprose",
  "mx-swagger",
]);

/**
 * 解析 SKILL.md 顶部 YAML Frontmatter 的基础键值（name / description）。
 */
function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!match) return null;
  const fields = {};
  for (const rawLine of match[1].split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const sepIndex = line.indexOf(":");
    if (sepIndex <= 0) continue;
    const key = line.slice(0, sepIndex).trim();
    const value = line.slice(sepIndex + 1).trim();
    fields[key] = value;
  }
  return fields;
}

/**
 * 检查文件首字节是否存在 UTF-8 BOM（0xEF 0xBB 0xBF）。
 */
function hasUtf8Bom(filePath) {
  const buf = fs.readFileSync(filePath);
  return buf.length >= 3 && buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf;
}

test("skills/ 目录完整包含全部 9 个约定技能", () => {
  assert.equal(fs.existsSync(SKILLS_DIR), true, "缺少 skills/ 目录");
  const actual = fs
    .readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  assert.deepEqual(actual, EXPECTED_SKILLS);
});

test("全部技能的 SKILL.md 编码无 BOM 且 Frontmatter 元数据合规", () => {
  for (const skillName of EXPECTED_SKILLS) {
    const skillFile = path.join(SKILLS_DIR, skillName, "SKILL.md");
    assert.equal(fs.existsSync(skillFile), true, `缺少 ${skillName}/SKILL.md`);
    assert.equal(hasUtf8Bom(skillFile), false, `${skillName}/SKILL.md 不应含 UTF-8 BOM`);

    const content = fs.readFileSync(skillFile, "utf8");
    const fm = parseFrontmatter(content);
    assert.ok(fm, `${skillName}/SKILL.md 缺少合法 YAML Frontmatter`);
    assert.equal(fm.name, skillName, `${skillName}/SKILL.md 的 name 必须与目录名一致`);
    assert.ok(fm.description && fm.description.length >= 12, `${skillName}/SKILL.md 缺少有效 description`);
    if (MANUAL_ONLY_SKILLS.has(skillName)) {
      assert.equal(
        fm["disable-model-invocation"],
        "true",
        `${skillName}/SKILL.md 必须声明 disable-model-invocation: true（仅手动触发）`,
      );
      assert.ok(
        fm.description.includes("仅限用户显式点名调用"),
        `${skillName}/SKILL.md 的 description 须明确仅显式点名调用边界以降低非原生支持客户端的误触率`,
      );
    } else {
      assert.equal(
        fm["disable-model-invocation"],
        undefined,
        `${skillName}/SKILL.md 属于自动触发规则型技能，不应设置 disable-model-invocation`,
      );
    }
    assert.equal(content.includes("<your-skills-repo>"), false, `${skillName}/SKILL.md 不应残留占位符`);
  }
});

test("safe-delete 技能脚本、测试与全部视觉流程图资产完整", () => {
  const required = [
    path.join(SKILLS_DIR, "safe-delete", "scripts", "safe-delete.mjs"),
    path.join(SKILLS_DIR, "safe-delete", "scripts", "safe-delete.test.mjs"),
    path.join(SKILLS_DIR, "safe-delete", ".safe-delete-protect.example"),
    path.join(REPO_ROOT, "assets", "safe-delete-flow.png"),
    path.join(REPO_ROOT, "assets", "mx-audit-flow.png"),
    path.join(REPO_ROOT, "assets", "mx-cleanup-flow.png"),
    path.join(REPO_ROOT, "assets", "mx-swagger-flow.png"),
    path.join(REPO_ROOT, "assets", "mx-noprose-flow.png"),
    path.join(REPO_ROOT, "assets", "backup-handoff-flow.png"),
    path.join(REPO_ROOT, "assets", "ui-proposal-visuals-flow.png"),
    path.join(REPO_ROOT, "assets", "ui-copy-trim-flow.png"),
    path.join(REPO_ROOT, "assets", "repo-layout.png"),
  ];
  for (const filePath of required) {
    assert.equal(fs.existsSync(filePath), true, `缺少必需文件：${path.relative(REPO_ROOT, filePath)}`);
  }
});

test("mx-audit 保持双轨只读核心契约与领域业务场景维度", () => {
  const content = fs.readFileSync(
    path.join(SKILLS_DIR, "mx-audit", "SKILL.md"),
    "utf8",
  );
  assert.ok(content.includes("严格只读"), "mx-audit 必须声明严格只读红线");
  assert.ok(content.includes("轨道 A"), "mx-audit 必须包含轨道 A");
  assert.ok(content.includes("轨道 B"), "mx-audit 必须包含轨道 B");
  assert.ok(content.includes("领域惯例与遗漏业务场景"), "轨道 B 必须包含领域惯例与遗漏业务场景维度");
  assert.equal(
    content.includes("严禁绑定任何特定历史项目"),
    false,
    "轨道 B 不应包含易误导 AI 忽略当前行业背景的括号禁令",
  );
});

test("ui-proposal-visuals 保持按体量分级出图与精准渲染核心契约", () => {
  const content = fs.readFileSync(
    path.join(SKILLS_DIR, "ui-proposal-visuals", "SKILL.md"),
    "utf8",
  );
  assert.ok(content.includes("L1"), "ui-proposal-visuals 必须包含 L1 局部微调规范");
  assert.ok(content.includes("L2"), "ui-proposal-visuals 必须包含 L2 页面级改造规范");
  assert.ok(content.includes("L3"), "ui-proposal-visuals 必须包含 L3 体系级重构规范");
  assert.ok(content.includes("HTML + CSS + 内联 SVG"), "ui-proposal-visuals 必须明确精准渲染红线");
});

test("ui-copy-trim 保持 8 条删减准则与存量两拍审查核心契约", () => {
  const content = fs.readFileSync(
    path.join(SKILLS_DIR, "ui-copy-trim", "SKILL.md"),
    "utf8",
  );
  assert.ok(content.includes("8 条删减准则"), "ui-copy-trim 必须包含 8 条删减准则");
  assert.ok(content.includes("不写实现口径"), "ui-copy-trim 必须禁止界面输出实现口径长句");
  assert.ok(content.includes("第一拍"), "ui-copy-trim 必须包含第一拍只读审查");
  assert.ok(content.includes("第二拍"), "ui-copy-trim 必须包含第二拍确认落地");
  assert.ok(content.includes("行为与数据结果断言"), "ui-copy-trim 必须包含测试断言解耦要求");
});

test("mx-noprose 保持跨 Agent 通用规则代码化、负向验证与安全删除核心契约", () => {
  const content = fs.readFileSync(
    path.join(SKILLS_DIR, "mx-noprose", "SKILL.md"),
    "utf8",
  );
  assert.ok(content.includes("第一拍"), "mx-noprose 必须包含第一拍只读盘点");
  assert.ok(content.includes("第二拍"), "mx-noprose 必须包含第二拍确认落地");
  assert.ok(content.includes("红灯负向验证"), "mx-noprose 必须要求新守护做红灯负向验证");
  assert.ok(content.includes("safe-delete"), "mx-noprose 必须声明删文件联动 safe-delete");
  assert.ok(content.includes("移出 AI 热路径"), "mx-noprose 必须保护人类决策留档");
});

test("根目录双语文档与引导提示词存在、无 BOM 且不含占位链接", () => {
  for (const docName of ["README.md", "README.en.md", "SETUP-PROMPT.md", "CHANGELOG.md", "CONTRIBUTING.md"]) {
    const docPath = path.join(REPO_ROOT, docName);
    assert.equal(fs.existsSync(docPath), true, `缺少根目录文档：${docName}`);
    assert.equal(hasUtf8Bom(docPath), false, `${docName} 不应含 UTF-8 BOM`);
    const content = fs.readFileSync(docPath, "utf8");
    assert.equal(content.includes("<your-skills-repo>"), false, `${docName} 不应残留占位符`);
  }
  const setupPrompt = fs.readFileSync(path.join(REPO_ROOT, "SETUP-PROMPT.md"), "utf8");
  assert.ok(setupPrompt.includes("safe-delete"), "SETUP-PROMPT.md 必须涵盖 safe-delete 实填与验证指引");
  assert.ok(setupPrompt.includes("ui-proposal-visuals"), "SETUP-PROMPT.md 必须涵盖 ui-proposal-visuals 常驻触发钩子指引");
  assert.ok(setupPrompt.includes("ui-copy-trim"), "SETUP-PROMPT.md 必须涵盖 ui-copy-trim 安装与常驻触发钩子指引");
  assert.ok(setupPrompt.includes("session-handoff"), "SETUP-PROMPT.md 必须涵盖 session-handoff 可选常驻钩子指引");
  for (const readmeName of ["README.md", "README.en.md"]) {
    const readmeContent = fs.readFileSync(path.join(REPO_ROOT, readmeName), "utf8");
    assert.ok(readmeContent.includes("mx-audit-flow.png"), `${readmeName} 必须引用 mx-audit-flow.png`);
    assert.ok(readmeContent.includes("mx-cleanup-flow.png"), `${readmeName} 必须引用 mx-cleanup-flow.png`);
    assert.ok(readmeContent.includes("mx-swagger-flow.png"), `${readmeName} 必须引用 mx-swagger-flow.png`);
    assert.ok(readmeContent.includes("mx-noprose-flow.png"), `${readmeName} 必须引用 mx-noprose-flow.png`);
    assert.ok(readmeContent.includes("ui-proposal-visuals-flow.png"), `${readmeName} 必须引用 ui-proposal-visuals-flow.png`);
    assert.ok(readmeContent.includes("ui-copy-trim-flow.png"), `${readmeName} 必须引用 ui-copy-trim-flow.png`);
    assert.ok(readmeContent.includes("repo-layout.png"), `${readmeName} 必须引用 repo-layout.png`);
  }
});
