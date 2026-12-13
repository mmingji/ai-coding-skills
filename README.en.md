# ai-coding-skills

<p align="left">
  <a href="./README.md">简体中文</a> | <strong>English</strong>
</p>

<p align="left">
  <a href="https://github.com/mmingji/ai-coding-skills/actions/workflows/test.yml"><img src="https://github.com/mmingji/ai-coding-skills/actions/workflows/test.yml/badge.svg" alt="Tests"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/Skills-6%20Modular-blue.svg" alt="6 Modular Skills">
  <img src="https://img.shields.io/badge/Node.js-%3E%3D18%20(safe--delete)-brightgreen.svg" alt="Node.js >= 18">
  <img src="https://img.shields.io/badge/Dependencies-0-success.svg" alt="Zero Dependencies">
  <img src="https://img.shields.io/badge/Compatible-Antigravity%20%7C%20Claude%20Code%20%7C%20Codex%20%7C%20Cursor-blueviolet.svg" alt="Cross-Agent Compatible">
</p>

A **cross-agent collection of on-demand Agent Skills**, maintained as **Layer 2 (Progressive Disclosure)** alongside [ai-coding-starter-kit](https://github.com/mmingji/ai-coding-starter-kit).

It bundles a zero-dependency Node.js recycle-bin deletion guard (`safe-delete`), local `git bundle` archiving (`local-git-backup`), a project-agnostic dual-track UX & logic audit (`interaction-audit`), two-phase repo cleanup (`project-cleanup`), upstream API integration auditing (`api-integration`), and standardized five-section session handoffs (`session-handoff`).

Compatible with **Antigravity, Claude Code, Codex, Cursor**, and any tool discovering `skills/<skill-name>/SKILL.md`.

> **Language Note:** Individual `SKILL.md` playbooks are authored in **Simplified Chinese** for Chinese-speaking AI workflows, while `safe-delete.mjs` outputs machine-readable JSON on `stdout` and concise `[OK]`/`[ERR]`/`[INFO]` diagnostics on `stderr`.

---

## Why a Standalone Skills Collection?

Modern AI coding agents load Skills via **Progressive Disclosure**: only each skill's `name` and one-line `description` stay in the session index, and the full `SKILL.md` instructions are loaded only when relevant. Keeping script-backed tools and deep specialty workflows here ensures:

- Your always-on `AGENTS.md` stays short and sharp without instruction dilution;
- Cloning one repository installs all 6 reusable skills offline with zero external npm dependencies or Git submodule friction.

---

## The 6 Included Skills

| Skill | Access Level | Core Capability & Boundaries | When to Trigger | Source |
| --- | --- | --- | --- | --- |
| `safe-delete` | Write (Recycle Bin + 6 Circuit Breakers) | Zero-dependency Node.js guard (`plan` / `apply` / `trash`) enforcing workspace jail, anti-symlink traversal, `.git`/`.env`/key protection, SHA-256 plan tokens, and OS recycle bin (fails closed; never falls back to permanent deletion) | Mandatory for any file or folder deletion | [`SKILL.md`](./skills/safe-delete/SKILL.md) · [`safe-delete.mjs`](./skills/safe-delete/scripts/safe-delete.mjs) |
| `local-git-backup` | Read-only check + archive | Verifies working tree cleanliness, creates & verifies a full `git bundle --all`, and audits `.gitignore` assets into irreproducible media, rebuildable caches, and sensitive credentials requiring encryption | Milestone archiving or local cold backup | [`SKILL.md`](./skills/local-git-backup/SKILL.md) |
| `interaction-audit` | **Strict Read-Only** | **Dual-track audit (reported separately, zero code edits)**:<br>1. **Track A (Code-Verified Bug Sweep)**: traces real multi-step user journeys for state drift, stale data, empty/error conflation, midnight/timezone bugs, rollback & concurrency issues with P0/P1/P2 severity and exact file/line citations;<br>2. **Track B (Product & UX Gap Review)**: steps outside current implementation across Onboarding → Daily Use → Long-Term Retention on 5 project-agnostic dimensions, listing Pain Point + Proposal + Scope (`Small`/`Medium`/`Large`) for approval | Post-MVP check, pre-QA sweep, or UX gap review | [`SKILL.md`](./skills/interaction-audit/SKILL.md) |
| `project-cleanup` | Two-phase Read/Write (Confirm Deletes) | **Phase 1 (Read-Only)**: scans unused files (with confidence tiers), dead code, stale/missing comments, encoding/BOM issues, and drifted docs.<br>**Phase 2 (After Approval)**: deletes only via `safe-delete`, minimizes diff noise, and runs full build/lint/test verification | Post-refactor cleanup or milestone hygiene | [`SKILL.md`](./skills/project-cleanup/SKILL.md) |
| `api-integration` | Read-Only Research + Docs | Exhaustively inventories upstream docs (forbids guesswork keyword searches), tracks revision chains back to earlier specs, maintains a 4-way gap matrix, and prunes integration docs to verified facts with redacted secrets | Third-party API onboarding or upstream spec updates | [`SKILL.md`](./skills/api-integration/SKILL.md) |
| `session-handoff` | **Strict Read-Only** | Runs live Git checks (`status`, `HEAD`) across involved repos and emits a clean, copy-pasteable 5-section handoff prompt for starting a fresh conversation | Milestone closeout, heavy context, or cross-day resumption | [`SKILL.md`](./skills/session-handoff/SKILL.md) |

---

## Quick Installation

`safe-delete` requires **Node.js `>= 18`** (zero third-party dependencies). The other 5 skills are pure Markdown workflows.

```bash
git clone https://github.com/mmingji/ai-coding-skills.git
cd ai-coding-skills
```

### Option 1: AI-Guided Installation & Localization (Recommended — Especially Standalone)

Paste [`SETUP-PROMPT.md`](./SETUP-PROMPT.md) into your AI coding agent (replacing `<你的 ai-coding-skills 目录>`). The agent will probe your OS/shell, Node.js version, recycle-bin availability, and global rules file, install selected skills cleanly (without nested folders), localize **only your installed local copies** (filling the real absolute path of `safe-delete.mjs` and pruning unrelated shell notes without touching this repo), verify `safe-delete.test.mjs`, and — if you are **not** using `ai-coding-starter-kit` — optionally append a minimal 2-to-3-line trigger hook to your existing global rules file after confirmation.

### Option 2: Manual CLI Copy

Copy all or selected directories from `skills/` into your agent's global skills folder (`~/.agents/skills/` or `%USERPROFILE%\.agents\skills\`) or a single project's `.agents/skills/`:

**Windows (PowerShell — idempotent, safe on repeated upgrades without creating nested subfolders):**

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

**macOS / Linux:**

```bash
mkdir -p "$HOME/.agents/skills"
cp -R ./skills/* "$HOME/.agents/skills/"
```

> **Tip for Proactive Triggers:** Because Skills load on demand, explicitly keep a one-line guardrail in your always-on `AGENTS.md` requiring `safe-delete` for every deletion (and optionally a one-line check to suggest `session-handoff` when a session gets long). See [ai-coding-starter-kit · templates/AGENTS.md](https://github.com/mmingji/ai-coding-starter-kit/blob/main/templates/AGENTS.md).

---

## Spotlight: `safe-delete` Guard Script

![safe-delete Guard & Circuit-Breaker Flow](./assets/safe-delete-flow.png)

### Modes & Circuit Breakers

| Mode | Purpose | Verification | Default Limits | Override Protected? |
| --- | --- | --- | --- | --- |
| `plan` | Source files, tests, user files, bulk cleanup | Read-only dry run; writes exact plan JSON + 8-char SHA-256 token | `50` entries / `100 MB` | Only with explicit `--allow-protected` (`.git` is never overridable) |
| `apply` | Executes an approved plan verbatim | Requires `--plan` + `--token` (15-min TTL) + re-runs all checks | Inherited from plan | Inherited from plan |
| `trash` | Small AI-created temporary files/artifacts | Runs all 6 circuit breakers directly to OS recycle bin | `20` entries / `20 MB` | Strictly forbidden |

**6 Built-in Circuit Breakers (Fail Closed, 0 Files Touched on Error):**
1. Rejects empty paths, `.`, `..`, drive/filesystem roots, UNC roots, OS directories, and home directories (as targets or `--root`).
2. Strict `--root` workspace jail via native `realpath` resolution (forbids deleting `--root` itself).
3. Blocks literal wildcards (`*`, `?`).
4. Blocks symlinks and Windows directory junctions via recursive `lstat`.
5. Protects `.git` unconditionally; protects `.env*` (allowing `.env.example`), private keys/keystores, and optional per-project [`.safe-delete-protect`](./skills/safe-delete/.safe-delete-protect.example).
6. Early-stop count/size caps + mandatory OS recycle bin (Windows `.NET SendToRecycleBin`, macOS Finder `osascript`, Linux `gio trash`).

### Verification

Run the zero-dependency test suite (validating all 6 `SKILL.md` manifests plus full `safe-delete` circuit breakers and live Windows recycle-bin tests):

```bash
npm test
```

---

## Companion Workflow Diagrams

### 1. `interaction-audit` — Dual-Track Read-Only Audit

![interaction-audit Dual-Track Read-Only Flow](./assets/interaction-audit-flow.png)

### 2. `project-cleanup` — Two-Phase Cleanup

```mermaid
flowchart LR
    A["Phase 1: Read-Only Scan<br/>Unused Files · Dead Code · Stale Comments · Drifted Docs"] --> B["Tiered Inventory<br/>Confirmed Unused vs Possible Dynamic Refs"]
    B --> C{"Human Approval"}
    C -- "Refine" --> B
    C -- "Approved" --> D["Phase 2: Scoped Execution<br/>Deletes via safe-delete plan/apply<br/>Minimal Diffs Only"]
    D --> E["Run Lint / Build / Tests<br/>0 Failures, 0 Silent Skips"]
```

### 3. `api-integration` — Upstream API Audit & Doc Hygiene

```mermaid
flowchart LR
    A["Exhaustive Doc Inventory<br/>Scan Every Heading & Endpoint Table"] --> B["Trace Revision Chains<br/>Cross-Check Prior Specs"]
    B --> C["4-Way Gap Matrix<br/>Both · Upstream Only<br/>Ours Only · Neither"]
    C --> D["Re-Audit on Spec Updates<br/>Prune Integration Doc & Redact Secrets"]
```

### 4. `local-git-backup` & `session-handoff` — Read-Only Archiving & Handoff

```mermaid
flowchart TD
    subgraph B["local-git-backup (Local Cold Archive)"]
        B1["Check Branch/HEAD & Dirty Tree<br/>Pause if Uncommitted Changes Exist"] --> B2["git bundle create --all<br/>Verify via git bundle verify"]
        B2 --> B3["Audit .gitignore in 3 Buckets<br/>Irreproducible · Rebuildable · Encrypt Secrets"]
    end
    subgraph H["session-handoff (Fresh Session Prompt)"]
        H1["Run Live git status & HEAD<br/>Never Guess Repo State"] --> H2["Rank 2 to 5 Must-Read Files"]
        H2 --> H3["Emit Copy-Pasteable 5-Section Prompt<br/>Read-Only & Secret-Free"]
    end
```

---

## Repository Layout

```mermaid
flowchart TD
    R["ai-coding-skills/"]
    R --> S["skills/"]
    R --> A["assets/ (safe-delete-flow.png · interaction-audit-flow.png)"]
    R --> T["scripts/validate-skills.test.mjs"]
    R --> G[".github/workflows/test.yml + ISSUE_TEMPLATE/"]
    R --> M["SETUP-PROMPT.md · package.json · README.md · README.en.md · CHANGELOG.md · CONTRIBUTING.md · LICENSE"]

    S --> S1["safe-delete/ (SKILL.md, scripts/safe-delete.mjs, safe-delete.test.mjs, .safe-delete-protect.example)"]
    S --> S2["local-git-backup/ (SKILL.md)"]
    S --> S3["interaction-audit/ (SKILL.md)"]
    S --> S4["project-cleanup/ (SKILL.md)"]
    S --> S5["api-integration/ (SKILL.md)"]
    S --> S6["session-handoff/ (SKILL.md)"]
```

## Companion Repository

- **[ai-coding-starter-kit](https://github.com/mmingji/ai-coding-starter-kit)**: 4-layer modular starter kit (`templates/AGENTS.md`, lightweight Two-Phase Bootstrap prompt, lean ADR baseline, GUI design spec template, and platform-grouped engineering checklist).

## License

[MIT](./LICENSE) © 2026 mmingji
