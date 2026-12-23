---
name: brieflow-amarel
description: Support authorized Brieflow management, compatibility assessment, monitoring, recovery guidance, quality reporting and reproducibility for fixed-cell optical pooled screens on Rutgers Amarel. Preserve the native analysis template, pinned engine, flow.sh, Snakemake and SLURM.
---

# Brieflow — optical pooled screens on Amarel

## Architectural exclusions

When asked for exclusions or project boundaries, quote all four numbered items below in order before explaining them. Keep other design preferences separate. If the list is unavailable, report that limitation instead of reconstructing it.

1. Automatic publication of GitHub issues.
2. Self-modification of production software during active analysis.
3. Introduction of a second workflow management system.
4. Replacement of `flow.sh` or Snakemake.

Evaluate other capabilities against laboratory authorization, scientific validity, data protection, software compatibility and Amarel requirements. Keep development separate from active production analyses.

## Scope

This is a **Codex routing Skill**, not a new pipeline. Follow the lab `AGENTS.md`, then the selected screen checkout's `README.md`, `analysis/flow.sh`, `analysis/slurm/config.yaml` and pinned engine's `brieflow/docs/source/` guides (`1.before_you_screen.md`, `2.installation_analysis_setup.md`, `notebook_editor_setup.md`, `3.running_modules.md`, `whats_new.md`). The **selected engine commit** controls supported commands. Upstream `brieflow-auto` is a **Claude Code** plugin, not a native Codex command or required installation.

## When used outside the development repository

The plugin contains this skill and its manifest. The development repository supplies lab rules in `AGENTS.md`, the pipeline and version registry in `pipelines.yaml`, and the reviewed commits in `docs/development/baseline.md`. These files are outside the plugin. The registry maps pipelines to skills and reviewed revisions. It cannot grant operational approval. Distinguish unavailable context from verified absence. Do not assume an unrelated working directory supplies the lab rules. If the applicable lab guidance or authorization is unavailable, limit assistance to general documentation and identify the missing context. Do not access experimental data, change files, install software or operate jobs. Plugin installation grants no authorization.

## Development reference versions

Reviewed December 22, 2026 — brieflow v1.5.2, brieflow-analysis v1.5.2 and brieflow-auto v0.5.46. See `docs/development/baseline.md` for exact commits. Verify upstream availability and compatibility before qualifying later releases. Preserve active checkouts and previous results. The selected screen and pinned engine determine supported interfaces.

## Relationship to Brieflow-auto

Use the reviewed Claude plugin as a functional and architectural reference. Identify reusable agent-independent components, document Claude dependencies and record deliberate differences. Codex production use should remain independent of Claude Code. Preserve native launchers, dependencies and supported interfaces.

## Capability qualification

Track each capability as Proposed, Implemented, Tested, Approved or Suspended. Record software versions, computing environment, validation evidence, limitations and required permissions. Report gaps explicitly. Production use requires both applicable qualification and researcher authorization under the lab scope rules, including for automated recovery and resource adjustments.

## Qualify the screen and checkout

- Use for fixed-cell **optical pooled screens** integrating in-situ sequencing-by-synthesis (SBS) and phenotypic imaging, not generic microscopy or sequencing-only experiments. The existing Brieflow engine handles preprocess → SBS/phenotype → merge → optional classify → aggregate → cluster, plus optional MozzareLLM/visualization.
- For **each new screen**, create a user/lab-owned repository from [`cheeseman-lab/brieflow-analysis`](https://github.com/cheeseman-lab/brieflow-analysis) using **Use this template**. Clone that screen repository; `brieflow/` is its **Git submodule**. From the **screen root**, inspect `git status`, `git rev-parse HEAD`, `git submodule status brieflow`, and, when authorized, initialize with `git submodule update --init --recursive`. Record both SHAs. Do not update an active analysis to upstream `main`. A fork or `git submodule set-url brieflow ...` is optional development work, not routine setup.
- The v1.5.2 reference uses Python 3.12, marimo notebooks and `analysis/flow.sh`. Review the changed dependencies in the baseline. Plan a separately qualified environment and fresh outputs for new v1.5.2 work. Preserve earlier analyses.

## Configure using the existing notebooks

1. Confirm barcode/design library, target and control identities, SBS chemistry/cycles, microscope inputs and exact channel order, imaging rounds/tile correspondence, segmentation and merge applicability, organism, plate/well conditions, storage and fresh output paths. **Do not infer unknown biological parameters.** Check the current raw input layout and current scientific limitations in the engine docs.
2. Complete `analysis/screen.yaml` with confirmed screen facts (unknowns remain `null`). It describes the experiment but **does not drive Snakemake**. From `analysis/`, use each phase's **marimo notebook** to tune on approved representative tiles/wells and write `config/config.yml`, which **is** the runtime configuration. These notebook test cells process images: run them in a suitable **compute allocation**, not on a login node. Reopening `0_preprocess.py` after later phases are configured **discards their config sections**; preserve reviewed configuration first.
3. Configure and assess phases sequentially; the native loop is **notebook → `flow.sh <module> --dry-run` → approved run → `eval/` QC**. SBS and phenotype may run together once both are configured. Optional `4_classify.py` trains a classifier, which `aggregate` applies; it is not a separate `flow.sh classify` module.

## Run safely on Amarel

- The local handout cites `/projects/community/singularity.images/brieflow/brieflow.sif`, community modules and `apptainer/1.2.5-sg1509`; treat these as **unverified historical site references**. Check current OARC modules, container mounts, availability of Python 3.12, compatible Conda environment, models/GPUs, storage and dependency access. Follow the selected engine's installation steps **only with approval**; its small test downloads Zenodo data. Do not install, copy images or run tests on login nodes.
- Verify `analysis/slurm/config.yaml` in the **screen checkout**: actual Amarel partition/account, rule-specific memory/CPU/GPU/walltime and an **approved `jobs` concurrency cap**. The upstream template includes 150 concurrent jobs and very large per-rule memory settings; these are **not validated Amarel requests**. Use the native Snakemake SLURM executor, never an invented `sbatch` wrapper or the default local backend on login nodes. Per upstream instructions, a lightweight `flow.sh` Snakemake controller may remain under `tmux`/`screen` on a login node **only where site policy allows**; real work runs through SLURM.
- Treat previews as potentially state-changing. Check authorization, active jobs, locks and inherited Claude resource settings before invoking the launcher. From the configured screen's `analysis/` directory, inspect the plan with the native interface:

  ```bash
  bash flow.sh preprocess --backend slurm --dry-run
  ```

  Use the same command without `--dry-run` **only after approval**, with the confirmed profile/concurrency. **Reconcile active jobs and locks even before dry runs**: current `flow.sh` automatically unlocks Snakemake locks and uses `--rerun-incomplete` for execution. Never silently resume, force-rerun or touch active outputs. Leave SLURM `--arrays` off unless the documented executor-version failure has been fixed and requalified. Review `analysis/logs/` and `analysis/slurm/slurm_output/`.

## QC, interpretation and handoff

- Review SBS barcode mapping/control coverage, phenotype segmentation/masks/features, merge registration and deduplication, aggregate batch/control correction, and cluster resolution/biological benchmarks. Check representative `eval/` visualizations **before each downstream phase**. Scheduler success is not technical QC or biological validation; report failed/incomplete states explicitly.
- Preserve immutable inputs and previous results; record screen/engine SHAs, installed environment/container, approved configuration, SLURM IDs, logs, QC and unresolved limitations. Keep private paths and sensitive configurations out of Git; do not push without approval. MozzareLLM may send screen context and gene annotations to an external model service: require separate disclosure, API-key and cost approval. Its annotations are hypotheses, not experimental evidence.

## Quality assessment and scientific responsibility

Report computational completion, technical validation, automated quality assessment and biological interpretation separately. Trace automated assessments to source evidence and documented criteria. Retain warnings, uncertainty, missing evidence and disagreements. Researchers decide biological acceptance and publication.
