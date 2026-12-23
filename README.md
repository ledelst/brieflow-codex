# Brieflow-Codex

A repository-local Codex skill for researchers using Brieflow for fixed-cell optical pooled screens on Rutgers Amarel.

**Phase 2 complete.** Codex discovered the repository skill in a fresh session and correctly summarized the reviewed versions and four architectural exclusions. Plugin packaging and production qualification on Amarel remain pending.

## For researchers

Start with the [researcher guide](docs/users/README.md). Open this repository in Codex and check for `brieflow-amarel` in the skill selector. For a documentation-only check, ask it to explain the reviewed versions without running commands or accessing experimental data.

## For maintainers

- [Lab instructions](AGENTS.md) define authorization and computing limits.
- [Registry](pipelines.yaml) maps Brieflow to its [Codex skill](.agents/skills/brieflow-amarel/SKILL.md).
- [Version evidence](docs/development/baseline.md) and [development history](docs/development/progress.md) document the review.

Keep screen repositories, private settings, environments and results elsewhere. Git ignores new paths by default. Review each addition and update the allowlist deliberately. Inspect content before staging, since ignored paths cannot prevent disclosure inside an allowed file.
