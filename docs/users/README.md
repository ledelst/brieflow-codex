# Brieflow-Codex researcher guide

**December 23, 2026** — In the development repository, a researcher confirmed that Codex listed the skill and correctly explained the three software versions and four project exclusions. This test covered documentation only. Scientific runs and automated recovery remain untested.

## Independent plugin check

In a fresh conversation outside the project, version 0.1.1 correctly listed all four exclusions and explained the registry. This resolved both errors seen in the 0.1.0 response for this test. Repeat the check after an upgrade.

Compare the answer against all four exclusions in the [lab rules](../../AGENTS.md). The project registry is `pipelines.yaml`, which lists pipelines, skills and reviewed versions. No answer from the plugin grants permission to run an experiment.

The [plugin](../../plugins/brieflow-codex/plugin.json) and repository skill share one source file. An installed copy can differ after source edits. The plugin was installed and verified as enabled in one personal Codex profile. Other users need their own setup. You can continue using the project folder without installing anything.

To verify an installed copy, test in a fresh session in an empty folder outside this repository. If the selector shows only `brieflow-codex`, select that plugin and request its `brieflow-amarel` skill by name. The full skill identifier in Codex is `brieflow-codex:brieflow-amarel`. You can also check `/skills`. Ask for the three reviewed versions and the four exclusions using only the skill text. Ask which lab policies are missing. A correct answer acknowledges that the lab files do not travel with the plugin. Keep data and job management out of this check. If you see two copies inside the project, only the outside-folder test distinguishes the installed plugin from the project skill.

## What an approval covers

Before agreeing, review the project, permitted tasks, resource limits, data access and when the assistant should stop. You can approve several listed tasks together. Anything beyond that scope needs a new decision. Recovery, resource changes and maintenance of isolated test environments are proposed features awaiting qualification.

The assistant may draft a GitHub issue for review. It cannot publish issues automatically or modify its production software during an active analysis. Brieflow keeps its existing workflow manager, launcher and Snakemake.

The project is for fixed-cell optical pooled screens combining in situ sequencing and phenotype imaging. The planned assistant will help researchers understand project status and review decisions. Researchers retain responsibility for scientific interpretation.

## Check that Codex can find the skill

1. Open the Brieflow-Codex folder in a fresh Codex session. Keep your experiment folder closed.
2. Look for `brieflow-amarel` in the skill selector. If absent, check that you opened the project root containing the [skill file](../../plugins/brieflow-codex/skills/brieflow-amarel/SKILL.md).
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

## What the current plugin can do

The December 23 comparison with Brieflow-auto found that version 0.1.1 can explain the reviewed software, laboratory rules and quality reports. Ask it to distinguish what a report shows from what still needs review. Use artificial examples or approved summaries only.

The ten Claude commands are not installed by this plugin. It has no verified ability to inspect a live run, operate notebooks, submit or recover jobs, adjust memory or approve results. Other tools available in a Codex session may still have access to files and commands. Selecting this skill grants no permission to use them.

Before relying on an answer, check which project and software revision it describes and whether the lab rules are available. If the assistant cannot establish those facts, keep the discussion general. See the [comparison table](../development/phase-4.md) for the evidence still needed.
