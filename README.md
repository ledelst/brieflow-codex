# Brieflow-Codex

A Codex plugin and repository-local skill for researchers using Brieflow for fixed-cell optical pooled screens on Rutgers Amarel.

**[Phase 5 Amarel assessment](docs/development/phase-5.md) complete.** The installed [plugin](plugins/brieflow-codex/plugin.json) passed a documentation check outside the development repository on version 0.1.1. Scientific execution and recovery on Amarel remain unqualified.

**[Phase 6A preview](docs/development/phase-6a.md) · 0.2.1** adds a documentation-only permission review. Version 0.2.1 is enabled in the test profile. All seven synthetic scenarios passed across versions 0.2.0 and 0.2.1. Tool enforcement remains untested.

**[Phase 6B synthetic review](docs/development/phase-6b.md) complete.** All 200 checks passed across the permission and identity tests. The [fictional researcher report](docs/users/README.md#reading-a-fictional-identity-report) demonstrates the design. Plugin 0.2.1 has no live identity inspector.

**[Phase 6C synthetic review](docs/development/phase-6c.md) complete.** All 707 checks across Phases 6A–6C passed with fictional evidence. Live controls remain unqualified. Plugin 0.2.1 still provides documentation and permission review only.

## For researchers

Start with the [researcher guide](docs/users/README.md). Open this repository in Codex and check for `brieflow-amarel` in the skill selector. For a documentation-only check, ask it to explain the reviewed versions without running commands or accessing experimental data.

## For maintainers

- [Lab instructions](AGENTS.md) define authorization and computing limits.
- [Registry](pipelines.yaml) maps Brieflow to its [Codex skill](plugins/brieflow-codex/skills/brieflow-amarel/SKILL.md).
- [Version evidence](docs/development/baseline.md) and [development history](docs/development/progress.md) document the review.

Keep screen repositories, private settings, environments and results elsewhere. Git ignores new paths by default. Review each addition and update the allowlist deliberately. Inspect content before staging, since ignored paths cannot prevent disclosure inside an allowed file.
