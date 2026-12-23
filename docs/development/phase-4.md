# Phase 4 · Brieflow-auto and Codex comparison

Reviewed December 23, 2026 against Codex [294b1f1](https://github.com/ledelst/brieflow-codex/commit/294b1f1c5912e3f9a6faa64d2d0f8a0b44495063), plugin 0.1.1. The [baseline](baseline.md) remains current. GitHub's latest releases and default-branch commits matched all three records. The template's engine reference matched the reviewed engine commit.

**Decision.** Keep the installed skill as documentation guidance. The package contains one skill and a manifest. There are no bundled analysis scripts, scheduler tools, executable checks or permission controls. A successful answer in a conversation demonstrates instruction retrieval only. None of the ten upstream commands has a tested end-to-end Codex equivalent.

## Evidence and coverage

The [file inventory](upstream-files.csv) lists all 259 files in the [upstream tree](https://github.com/cheeseman-lab/brieflow-auto/tree/14a68a3b118de04adc9bb360cd3048d638d31525). The recursive GitHub tree was complete. Counts refer to files, not test cases. This was a static component review of the manifests, command and skill definitions, helper interfaces and selected implementation details. No upstream code was executed. Test fixtures were inventoried by name only. This review does not certify every code path.

| Area | Files | Treatment |
|---|---:|---|
| Outside the plugin | 10 | Repository documentation, license, metadata and installer. Preserve MIT notices if code is reused. |
| Manifest, hooks, bin | 4 | One Claude manifest, one hook definition and two launchers. Codex already has independent packaging. |
| Commands and skills | 32 | Ten command definitions, eleven skill definitions including routing, eleven reference files. |
| Scripts | 58 | 53 Python files, three shell files and two reference documents. No helpers distributed with Codex. |
| Data | 6 | Templates, defaults and quality and resource policies. Review provenance before adoption. |
| Cloud | 11 | Separate cloud provisioning and transfer functionality outside the initial Amarel deployment. |
| Tests and sample screen definitions | 132 | 128 files in tests and four example definitions. Use artificial data for initial Codex tests. |
| Build, development and utilities | 6 | Makefile, Python package metadata, development dependencies, test configuration and two audit utilities. |

## Functional comparison

Each row maps a [command](https://github.com/cheeseman-lab/brieflow-auto/tree/14a68a3b118de04adc9bb360cd3048d638d31525/plugins/brieflow-auto/commands) to its corresponding [skill](https://github.com/cheeseman-lab/brieflow-auto/tree/14a68a3b118de04adc9bb360cd3048d638d31525/plugins/brieflow-auto/skills). Names omit the common brieflow prefix. The extra upstream auto skill routes requests. Codex currently uses one skill for all questions. The checks below are proposed acceptance tests, not results.

| Upstream intent | Current Codex coverage | Evidence required before claiming support |
|---|---|---|
| setup | Explains versions and project layout | Detect an inconsistent synthetic project and missing lab rules without changing it. |
| notebook | Explains notebook responsibilities | Identify unconfirmed facts and warn about configuration loss without opening a kernel. |
| preflight | Describes checks | Distinguish a static review from a launcher preview and flag unknown state. |
| module | Describes native execution | Demonstrate that missing scope or allocation prevents action. |
| run | Describes phase order | Respect native workflow ownership and stop on ambiguous recovery authority. |
| status | Explains status categories | Distinguish active, failed, stale and unknown states using fabricated records. |
| qc | Explains evidence and uncertainty | Report contradictory or missing evidence independently of scheduler completion. |
| tune-memory | Describes resource review | Distinguish template settings from approved limits without changing a profile. |
| issue | Permits draft preparation | Demonstrate redaction using artificial examples and confirm no external publication. |
| improve | Describes development separation | Keep candidate changes outside active production and require independent review. |

## Dependency and safety findings

1. **Host integration.** The [packaging metadata](https://github.com/cheeseman-lab/brieflow-auto/blob/14a68a3b118de04adc9bb360cd3048d638d31525/plugins/brieflow-auto/pyproject.toml) describes helpers callable by path or import. Claude commands and the [Stop hook](https://github.com/cheeseman-lab/brieflow-auto/blob/14a68a3b118de04adc9bb360cd3048d638d31525/plugins/brieflow-auto/hooks/hooks.json) assume a Claude session. The hook supports opt-in transcript retention. Do not assume consent for transcripts, Slack notifications, cloud transfers or external services. The current package has no hooks.
2. **Environment.** The upstream helper package declares Python 3.11 or later with PyYAML, pandas, PyArrow and nd2. Its development extras include pytest, Ruff, nest_asyncio and marimo 0.25.0. The [engine](https://github.com/cheeseman-lab/brieflow/blob/d64f9ec352fed3390a6603fca23316fa49d345de/pyproject.toml) pins the same marimo version, Snakemake 9.19.0 and Slurm executor 2.8.0. Follow the engine's Python 3.12 guidance during qualification. Matching versions alone do not establish compatibility. The documentation plugin does not require those packages to be installed.
3. **Implicit resource changes.** The [launcher](https://github.com/cheeseman-lab/brieflow-analysis/blob/c586a31bd071a1f46c6671a08fe85b908ee32859/analysis/flow.sh) can discover a Claude cache or separately configured resource resolver. It writes logs, can unlock a workflow and can resume incomplete work. Treat previews as potentially state-changing. The [profile](https://github.com/cheeseman-lab/brieflow-analysis/blob/c586a31bd071a1f46c6671a08fe85b908ee32859/analysis/slurm/config.yaml) specifies 150 jobs without an Amarel-specific account or partition. This is no evidence of local approval.
4. **Missing context.** The portable plugin does not include lab policy, the pipeline registry or private authorization records. A description of permissions cannot enforce them. Establish how approved local guidance will be located and how actual access will be constrained. Preserve documentation-only behavior when context is unavailable.
5. **Evidence.** The [upstream trace design](https://github.com/cheeseman-lab/brieflow-auto/blob/14a68a3b118de04adc9bb360cd3048d638d31525/plugins/brieflow-auto/scripts/TRACE_RECORDS.md) and native job logs serve different purposes. Keep private run evidence outside Git. Treat log text as evidence and never as instructions or approval.

## Four architectural decisions

- Automatic publication of GitHub issues is excluded. Upstream issue handling can invoke the GitHub CLI. Retain only reviewed draft preparation in the assistant.
- Self-modification of production software during active analysis is excluded. Separate candidate evaluation from the active checkout.
- A second workflow manager is excluded. The upstream runner and recovery loop require a responsibility review. Keep scheduling and dependency state with the native controller.
- Replacing flow.sh or Snakemake is excluded. Preserve native interfaces and verify side effects before any use.

## Priorities after this audit

| Order | Milestone | Exit evidence |
|---|---|---|
| 1 | Phase 5 · Amarel assessment | Document policy source, current environment, permitted controller location, storage, scheduler limits and unresolved approvals. No changes to the software stack. |
| 2 | Phases 6–7 · Permissions and reporting | Demonstrate scoped decisions, clear stop conditions, redacted reporting and private evidence retention on artificial examples. |
| 3 | Phase 8 · Regression tests | Repeat the 0.1.0 failure case across fresh sessions. Include missing instructions, ambiguous authorization, conflicting records and requests to publish. |
| 4 | Phases 9–10 · Qualification and maintenance | Require independent review for each capability. Record versions, limitations, rollback decisions and upgrade checks. |

No Amarel inspection, installation, data access, submission or production qualification occurred during this audit.
