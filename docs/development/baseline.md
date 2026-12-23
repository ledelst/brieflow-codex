# Phase 1 development reference

Verified on 2026-12-22. All three releases were published on 2026-12-01. Each release tag resolves to the same commit as that repository's default branch (`main`) on the review date. The commit column fixes the revision for this review even if a branch or tag later moves.

| Repository | Role | Release | Commit | Source at this revision |
|---|---|---|---|---|
| [brieflow](https://github.com/cheeseman-lab/brieflow) | Scientific engine | [v1.5.2](https://github.com/cheeseman-lab/brieflow/releases/tag/v1.5.2) | [`d64f9ec352fed3390a6603fca23316fa49d345de`](https://github.com/cheeseman-lab/brieflow/commit/d64f9ec352fed3390a6603fca23316fa49d345de) | [Changes](https://github.com/cheeseman-lab/brieflow/blob/d64f9ec352fed3390a6603fca23316fa49d345de/docs/source/whats_new.md) |
| [brieflow-analysis](https://github.com/cheeseman-lab/brieflow-analysis) | Screen template | [v1.5.2](https://github.com/cheeseman-lab/brieflow-analysis/releases/tag/v1.5.2) | [`c586a31bd071a1f46c6671a08fe85b908ee32859`](https://github.com/cheeseman-lab/brieflow-analysis/commit/c586a31bd071a1f46c6671a08fe85b908ee32859) | [Launcher](https://github.com/cheeseman-lab/brieflow-analysis/blob/c586a31bd071a1f46c6671a08fe85b908ee32859/analysis/flow.sh) |
| [brieflow-auto](https://github.com/cheeseman-lab/brieflow-auto) | Claude plugin, design reference only | [v0.5.46](https://github.com/cheeseman-lab/brieflow-auto/releases/tag/v0.5.46) | [`14a68a3b118de04adc9bb360cd3048d638d31525`](https://github.com/cheeseman-lab/brieflow-auto/commit/14a68a3b118de04adc9bb360cd3048d638d31525) | [Changelog](https://github.com/cheeseman-lab/brieflow-auto/blob/14a68a3b118de04adc9bb360cd3048d638d31525/CHANGELOG.md) |

**Qualification status for all three** — Available and reviewed for version identity and selected compatibility issues. No local builds, runtime tests, scientific validation or Amarel approval. The Claude plugin serves as a reference only.

## What the evidence establishes

- The template's [source tree](https://github.com/cheeseman-lab/brieflow-analysis/tree/c586a31bd071a1f46c6671a08fe85b908ee32859) records the engine in the table as its `brieflow` submodule. This confirms the intended pairing. An individual screen may use a different pair.
- The [installation guide](https://github.com/cheeseman-lab/brieflow/blob/d64f9ec352fed3390a6603fca23316fa49d345de/docs/source/2.installation_analysis_setup.md) specifies Python 3.12. The release changes NumPy to 2.4.5, pandas to 2.3.3 and the Slurm executor to 2.8.0. Upstream calls for a rebuilt environment and fresh outputs. Preserve active installations and results.
- The [template profile](https://github.com/cheeseman-lab/brieflow-analysis/blob/c586a31bd071a1f46c6671a08fe85b908ee32859/analysis/slurm/config.yaml) lists 150 concurrent jobs. Amarel limits are unknown. Faster submission makes reviewing the limit important. The launcher can discover Claude resource settings, write logs and unlock workflows even during a preview. Execution can rerun incomplete work. Treat launcher calls as potentially state-changing.
- The auto release follows the new named secondary object format. Its [architecture](https://github.com/cheeseman-lab/brieflow-auto/blob/14a68a3b118de04adc9bb360cd3048d638d31525/HARNESS.md) informs the design. Preserve native launchers and scientific defaults. Exclude additional orchestration and automated retries.

## Recheck procedure

1. For each repository read GitHub repository metadata, the default branch commit and the latest published release. Resolve annotated tags through their tag objects to the underlying commit.
2. Compare the release and branch commits separately. Inspect the template tree entry for the engine and compare its full commit with the selected engine. Record any divergence before choosing a new baseline.
3. Review changed release notes, dependencies and launcher behavior. Append a dated review to the [development log](progress.md) and retain prior revisions. Update the [researcher guide](../users/README.md) for user-visible changes.
4. Check an actual authorized screen separately before use. Record its own revision and engine, including any local changes, in private project records. Never update an active checkout as part of a version check.
