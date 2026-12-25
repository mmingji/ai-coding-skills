# ai-coding-skills

<p align="left">
  <a href="./README.md">简体中文</a> | <strong>English</strong>
</p>

<p align="left">
  <a href="https://github.com/mmingji/ai-coding-skills/actions/workflows/test.yml"><img src="https://github.com/mmingji/ai-coding-skills/actions/workflows/test.yml/badge.svg" alt="Tests"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/Skills-9%20Modular-blue.svg" alt="9 Modular Skills">
  <img src="https://img.shields.io/badge/Node.js-%3E%3D18%20(safe--delete)-brightgreen.svg" alt="Node.js >= 18">
  <img src="https://img.shields.io/badge/Dependencies-0-success.svg" alt="Zero Dependencies">
  <img src="https://img.shields.io/badge/Compatible-Antigravity%20%7C%20DSH%20%7C%20Claude%20Code%20%7C%20Codex%20%7C%20Cursor-blueviolet.svg" alt="Cross-Agent Compatible">
</p>

A **cross-agent collection of on-demand Agent Skills**, maintained as **Layer 2 (Progressive Disclosure)** alongside [ai-coding-starter-kit](https://github.com/mmingji/ai-coding-starter-kit).

It bundles 4 auto-triggered rule-bound guardrails — a zero-dependency Node.js recycle-bin deletion guard (`safe-delete`), standardized five-section session handoffs (`session-handoff`), scope-tiered visual UI proposal comparisons (`ui-proposal-visuals`), and minimal UI microcopy trimming & audit (`ui-copy-trim`) — alongside 5 manual-only `mx-*` heavy workflows (`disable-model-invocation: true`): local `git bundle` archiving (`mx-backup`), dual-track read-only UX & domain audit (`mx-audit`), two-phase repo cleanup (`mx-cleanup`), upstream API integration auditing (`mx-swagger`), and agent-instruction code-ification & prose pruning (`mx-noprose`).

Compatible with **Antigravity, DSH (DeepSeek Harness), Claude Code, Codex, Cursor**, and any tool discovering `skills/<skill-name>/SKILL.md`.

> **Language Note:** Individual `SKILL.md` playbooks are authored in **Simplified Chinese** for Chinese-speaking AI workflows, while `safe-delete.mjs` outputs machine-readable JSON on `stdout` and concise `[OK]`/`[ERR]`/`[INFO]` diagnostics on `stderr`.

---

## Why a Standalone Skills Collection?

Modern AI coding agents load Skills via **Progressive Disclosure**: only each skill's `name` and one-line `description` stay in the session index, and the full `SKILL.md` instructions are loaded only when relevant. Keeping script-backed tools and deep specialty workflows here ensures:

- Your always-on `AGENTS.md` stays short and sharp without instruction dilution;
- Cloning one repository installs all 9 reusable skills offline with zero external npm dependencies or Git submodule friction.

---

## The 9 Included Skills

Split cleanly by invocation mode: **4 auto-triggered guardrails** paired with your always-on `AGENTS.md`, plus **5 manual-only `mx-*` workflows** (prefixed with `mx-` for fast slash-command completion, marked `disable-model-invocation: true` with explicit anti-mis-trigger boundaries).

| Skill | Invocation | Access Level | Core Capability & Boundaries | When to Trigger | Source |
| --- | --- | --- | --- | --- | --- |
| `safe-delete` | Auto (Rule-bound) | Write (Recycle Bin + 6 Circuit Breakers) | Zero-dependency Node.js guard (`plan` / `apply` / `trash`) enforcing workspace jail, anti-symlink traversal, `.git`/`.env`/key protection, SHA-256 plan tokens, and OS recycle bin (fails closed; never falls back to permanent deletion) | Mandatory for any file or folder deletion | [`SKILL.md`](./skills/safe-delete/SKILL.md) · [`safe-delete.mjs`](./skills/safe-delete/scripts/safe-delete.mjs) |
| `session-handoff` | Auto (Rule-bound) | **Strict Read-Only** | Runs live Git checks (`status`, `HEAD`) across involved repos and emits a clean, copy-pasteable 5-section handoff prompt for starting a fresh conversation | Milestone closeout, heavy context, or cross-day resumption | [`SKILL.md`](./skills/session-handoff/SKILL.md) |
| `ui-proposal-visuals` | Auto (Rule-bound) | **Read-Only + Visual Proposal** | **Scope-tiered visual UI proposals**: scales visuals by scope — L1 local micro-tweaks (compact inline card with zoom + 1:1 context; attaches a static preview screenshot in chat when delivered via non-inline board/page), L2 page-level redesigns (side-by-side multi-screen board), L3 full UI overhauls (interactive multi-page prototype) — enforcing crisp HTML/CSS/SVG over blurry image generation and zero code edits before approval | Any UI, palette, icon, layout, or redesign proposal | [`SKILL.md`](./skills/ui-proposal-visuals/SKILL.md) |
| `ui-copy-trim` | Auto (Rule-bound) | Two-phase Read/Write (Confirm Edits) | **UI copy trimming & audit**: 8 microcopy pruning rules (name actions instead of describing features, omit implementation/storage/acceptance-target/demo boilerplate, keep only critical irreversible consequences, avoid repeating headings, replace prose with controls) plus a two-phase audit for existing screens (read-only Markdown Before/After table — pairing with `ui-proposal-visuals` visual comparison on demand when removing whole containers or shifting layout whitespace — plus affected test inventory first, then minimal edits and decoupling brittle copy assertions into behavioral assertions) | Writing/revising UI copy, trimming existing explanatory prose, or decoupling copy-locked tests | [`SKILL.md`](./skills/ui-copy-trim/SKILL.md) |
| `mx-backup` | **Manual-only** (`/mx-backup`) | Read-only check + archive | Verifies working tree cleanliness, creates & verifies a full `git bundle --all`, and audits `.gitignore` assets into irreproducible media, rebuildable caches, and sensitive credentials requiring encryption | Milestone archiving or local cold backup | [`SKILL.md`](./skills/mx-backup/SKILL.md) |
| `mx-audit` | **Manual-only** (`/mx-audit`) | **Strict Read-Only** | **Dual-track audit (reported separately, zero code edits)**:<br>1. **Track A (Code-Verified Bug Sweep)**: traces real multi-step user journeys for state drift, stale data, empty/error conflation, midnight/timezone bugs, cancellation, rollback & concurrency issues with P0/P1/P2 severity and exact file/line citations;<br>2. **Track B (Domain & UX Gap Review)**: steps outside current implementation using the project's domain conventions across Onboarding → Daily Use → Long-Term Retention on 6 dimensions (missing business scenarios + 5 UX baselines), listing Pain Point + Proposal + Scope (`Small`/`Medium`/`Large`) for approval | Post-MVP check, pre-QA sweep, or UX gap review | [`SKILL.md`](./skills/mx-audit/SKILL.md) |
| `mx-cleanup` | **Manual-only** (`/mx-cleanup`) | Two-phase Read/Write (Confirm Deletes) | **Phase 1 (Read-Only)**: scans unused files (with confidence tiers), dead code, stale/duplicate/missing comments, encoding/BOM issues, drifted project docs, and stale/frozen process ledgers.<br>**Phase 2 (After Approval)**: deletes only via `safe-delete`, minimizes diff noise, and runs full build/lint/test verification (use `/mx-noprose` for agent rule-to-code enforcement) | Post-refactor cleanup or milestone hygiene | [`SKILL.md`](./skills/mx-cleanup/SKILL.md) |
| `mx-swagger` | **Manual-only** (`/mx-swagger`) | Read-Only Research + Docs | Covers Swagger / OpenAPI specs and third-party API doc bundles: exhaustively inventories upstream docs (forbids guesswork keyword searches; logs irrelevant modules without reading full text), tracks revision chains back to earlier specs, maintains a 4-way gap matrix, and prunes integration docs to verified facts with redacted secrets | Third-party API onboarding or upstream spec updates | [`SKILL.md`](./skills/mx-swagger/SKILL.md) |
| `mx-noprose` | **Manual-only** (`/mx-noprose`) | Two-phase Read/Write (Guard Before Delete) | **Rule-to-code & instruction pruning**: audits `AGENTS.md` / Skills / `docs/**`, encodes mechanically enforceable rules into types, lints, static guard tests, or verification scripts (with red-test negative verification first), removes duplicated prose & stale process ledgers via `safe-delete`, eliminates double-written baseline numbers, and moves human decision archives off the AI hot path (use `/mx-cleanup` for routine source/dead-code cleanup) | Bloated agent rules/docs, recurring prose reminders, or AI context hygiene | [`SKILL.md`](./skills/mx-noprose/SKILL.md) |

---

## Quick Installation

`safe-delete` requires **Node.js `>= 18`** (zero third-party dependencies). The other 8 skills are pure Markdown workflows.

```bash
git clone https://github.com/mmingji/ai-coding-skills.git
cd ai-coding-skills
```

### Option 1: AI-Guided Installation & Localization (Recommended — Especially Standalone)

Paste [`SETUP-PROMPT.md`](./SETUP-PROMPT.md) into your AI coding agent (replacing `<你的 ai-coding-skills 目录>`). The agent will probe your OS/shell, Node.js version, recycle-bin availability, and global rules file, install selected skills cleanly (without nested folders), localize **only your installed local copies** (filling the real absolute path of `safe-delete.mjs` and pruning unrelated shell notes without touching this repo), verify `safe-delete.test.mjs`, and — if you are **not** using `ai-coding-starter-kit` — optionally append minimal 2-to-4-line trigger hooks to your existing global rules file after confirmation.

### Option 2: Manual CLI Copy

Copy all or selected directories from `skills/` into your agent's global skills folder (`~/.agents/skills/` or `%USERPROFILE%\.agents\skills\`, natively discovered by Antigravity, DSH, etc.; DSH also supports `~/.dsh/skills/`) or a single project's `.agents/skills/` (or `.dsh/skills/`):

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

> **Tip for Proactive Triggers:** Because Skills load on demand, keep brief one-line guardrails in your always-on `AGENTS.md` requiring `safe-delete` for every deletion, `ui-proposal-visuals` so UI proposals always include scope-matched visual comparisons rather than text alone (for DSH with `open-artifacts`, specify in `~/.dsh/AGENTS.md` to scope content with `ui-proposal-visuals` first, then render via `open-artifacts` with a `snapshot` image in chat for L1 to prevent skill routing conflicts), `ui-copy-trim` to keep UI microcopy minimal and keep tests asserting behavior rather than long prose, and optionally `session-handoff` when a session gets long. See [ai-coding-starter-kit · templates/AGENTS.md](https://github.com/mmingji/ai-coding-starter-kit/blob/main/templates/AGENTS.md).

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
6. Early-stop count/size caps + mandatory OS recycle bin (Windows `.NET SendToRecycleBin`, macOS `/usr/bin/trash -s` with `NSFileManager` `osascript` fallback without Finder prompts, Linux `gio trash`).

### Verification

Run the zero-dependency test suite (validating all 9 `SKILL.md` manifests plus full `safe-delete` circuit breakers and live Windows/macOS recycle-bin tests):

```bash
npm test
```

---

## Companion Workflow Diagrams

### 1. `mx-audit` — Dual-Track Read-Only Audit (Manual-Only)

![mx-audit Dual-Track Read-Only Flow](./assets/mx-audit-flow.png)

### 2. `mx-cleanup` — Two-Phase Cleanup (Manual-Only)

![mx-cleanup Two-Phase Cleanup Flow](./assets/mx-cleanup-flow.png)

### 3. `mx-swagger` — Upstream API Audit & Doc Hygiene (Manual-Only)

![mx-swagger Upstream API Audit Flow](./assets/mx-swagger-flow.png)

### 4. `mx-noprose` — Rule-to-Code & Instruction Pruning (Manual-Only)

![mx-noprose Rule-to-Code & Instruction Pruning Flow](./assets/mx-noprose-flow.png)

### 5. `mx-backup` & `session-handoff` — Read-Only Archiving & Handoff

![mx-backup & session-handoff Flow](./assets/backup-handoff-flow.png)

### 6. `ui-proposal-visuals` — Scope-Tiered Visual UI Proposals

![ui-proposal-visuals Scope-Tiered Visual Flow](./assets/ui-proposal-visuals-flow.png)

### 7. `ui-copy-trim` — UI Copy Trimming & Two-Phase Audit

![ui-copy-trim UI Copy Trimming & Audit Flow](./assets/ui-copy-trim-flow.png)

---

## Repository Layout

![ai-coding-skills Repository Layout](./assets/repo-layout.png)

## Companion Repository

- **[ai-coding-starter-kit](https://github.com/mmingji/ai-coding-starter-kit)**: 4-layer modular starter kit (`templates/AGENTS.md`, lightweight Two-Phase Bootstrap prompt, lean ADR baseline, GUI design spec template, and platform-grouped engineering checklist).

## License

[MIT](./LICENSE) © 2026 mmingji
