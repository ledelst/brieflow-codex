# Brieflow-Codex researcher guide

**December 23, 2026** — A researcher confirmed that Codex listed the skill and correctly explained the three software versions and four project exclusions. This test covered documentation only. Scientific runs and automated recovery remain untested.

## What an approval covers

Before agreeing, review the project, permitted tasks, resource limits, data access and when the assistant should stop. You can approve several listed tasks together. Anything beyond that scope needs a new decision. Recovery, resource changes and maintenance of isolated test environments are proposed features awaiting qualification.

The assistant may draft a GitHub issue for review. It cannot publish issues automatically or modify its production software during an active analysis. Brieflow keeps its existing workflow manager, launcher and Snakemake.

The project is for fixed-cell optical pooled screens combining in situ sequencing and phenotype imaging. The planned assistant will help researchers understand project status and review decisions. Researchers retain responsibility for scientific interpretation.

## Check that Codex can find the skill

1. Open the Brieflow-Codex folder in a fresh Codex session. Keep your experiment folder closed.
2. Look for `brieflow-amarel` in the skill selector. If absent, check that you opened the project root containing the [skill file](../../.agents/skills/brieflow-amarel/SKILL.md).
3. Select the skill and ask “Using only the project documentation, explain the three reviewed software versions. Do not run commands, edit files or access experiment data.”
4. Compare the response with the versions below. This checks whether Codex can use the guidance. It does not test a scientific run.

## What to do now

1. Check that the intended development project is Brieflow-Codex. Keep your experiment, images and results in their existing locations.
2. Review the proposed software combination. Brieflow 1.5.2 performs the analysis. Brieflow-analysis 1.5.2 supplies the experiment template. Brieflow-auto 0.5.46 is a design reference only. You do not need to install Claude.
3. If you already have an analysis underway, keep its current software and results unchanged. An earlier analysis can stay on its existing version. The new version requires a separate environment review and fresh outputs.
4. Before future use, wait for a documented Amarel compatibility assessment and a review of resource needs and permissions. Do not launch a preview to check readiness. Even a preview can change workflow records.

## What to share

For planning, a public software version and whether the project is new or ongoing are sufficient. Keep microscopy images, sequencing reads, sensitive identifiers, credentials, private paths and unpublished results out of chat.

## How to read a future report

A completed computing job means the scheduler finished handling it. Technical review checks the expected files and warnings. Automated quality checks should identify their evidence, criteria and uncertainties. Biological acceptance requires a researcher's assessment of the evidence. Each outcome should be reported separately.

For the exact software revisions, see the [development reference](../development/baseline.md).
