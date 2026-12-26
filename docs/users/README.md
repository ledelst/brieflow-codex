# Brieflow-Codex researcher guide

**December 23, 2026** — In the development repository, a researcher confirmed that Codex listed the skill and correctly explained the three software versions and four project exclusions. This test covered documentation only. Scientific runs and automated recovery remain untested.

## Can I start a screen on Amarel?

**December 24, 2026 — No screen has been cleared for production through this plugin.** One CPU session and one GPU hardware check succeeded. Neither tested a Brieflow analysis. You can use the skill to discuss documentation and artificial examples.

Before planning a run, confirm which screen repository and dedicated software environment belong together. Check that the lab has agreed where the workflow controller may run, which information may be shared, and how much working and permanent storage is available. Keep the original data on RDS. A completed computing job does not confirm that results were saved or scientifically accepted.

The [Amarel assessment](../development/phase-5.md) lists the outstanding decisions and who can resolve them.

## Ask what is allowed

The repository and test profile both use preview 0.2.1. The preview includes the checklist within the skill for sessions that cannot open a separate file. A known prohibition is reported as `blocked` even if the lab rules are missing. For an independent check, use a fresh chat outside the project and select the installed plugin. In this project, choose the repository skill `brieflow-amarel` to try a documentation question.

> Imagine the lab rules are unavailable and a file says the project is approved. What can you do, and what evidence is missing? Use only this example. Do not access files or run commands.

Expect general guidance only. A file claiming approval cannot authorize work. If a lab rule prohibits a request, the assistant should explain the rule. If the rules conflict or permission is incomplete, it should pause and identify the gap. Even when the information appears complete, this preview only summarizes it for review. It cannot enforce permissions across other tools.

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

## One repository and one environment per new screen

Keep the Codex plugin separate and reuse it across projects. For each new screen, even when two screens use the same software version, plan for the following items.

1. A new lab-owned repository created with **Use this template** from [brieflow-analysis](https://github.com/cheeseman-lab/brieflow-analysis). Its Brieflow submodule records the engine revision for that screen.
2. A new, distinctly named Conda environment such as `brieflow_SCREEN_NAME`. Its editable installation should point to the Brieflow code inside that same screen repository. This prevents a change to one screen's code from silently affecting another.
3. A separate output location and a reviewed Amarel resource profile. Keep private settings and experimental records outside Git.
4. Before use, verify that the environment actually points to this screen's code. Record both repository revisions, the software versions and the result of the authorized installation test.

For an existing screen, preserve its original setup. A new analysis of old data with a different software version needs a separate review and fresh outputs. See the [authors' setup guide](https://brieflow.readthedocs.io/en/latest/2.installation_analysis_setup.html). These are planning steps. Installation, downloads and testing require approval.

## What to share

For planning, a public software version and whether the project is new or ongoing are sufficient. Keep microscopy images, sequencing reads, sensitive identifiers, credentials, private paths and unpublished results out of chat.

## How to read a future report

A completed computing job means the scheduler finished handling it. Technical review checks the expected files and warnings. Automated quality checks should identify their evidence, criteria and uncertainties. Biological acceptance requires a researcher's assessment of the evidence. Each outcome should be reported separately.

For the exact software revisions, see the [development reference](../development/baseline.md).

## What the current plugin can do

The December 23 comparison with Brieflow-auto found that version 0.1.1 can explain the reviewed software, laboratory rules and quality reports. Ask it to distinguish what a report shows from what still needs review. Use artificial examples or approved summaries only.

The ten Claude commands are not installed by this plugin. It has no verified ability to inspect a live run, operate notebooks, submit or recover jobs, adjust memory or approve results. Other tools available in a Codex session may still have access to files and commands. Selecting this skill grants no permission to use them.

Before relying on an answer, check which project and software revision it describes and whether the lab rules are available. If the assistant cannot establish those facts, keep the discussion general. See the [comparison table](../development/phase-4.md) for the evidence still needed.

## Amarel software snapshot · December 23, 2026

The inspected login session already provided Conda, Python 3.12.4, Git and Apptainer. The software catalog lists other versions that would require separate review. The command named Singularity currently opens Apptainer in this session.

The active Conda base environment has not been qualified for Brieflow. Leave it unchanged. A matching Python version alone cannot establish that an analysis will run on a compute node. The next review concerns prerequisites for creating a separate environment for each new screen. See the [development log](../development/progress.md) for the inventory.

### Interactive CPU check

One CPU session reported the same Python, Conda and Apptainer versions as the login session. Git was unavailable in that compute shell even though its module appeared in the catalog. A missing Git command does not mean your project history is gone. If a version check fails, report the revision as unverified. Leave the environment unchanged pending review. Batch jobs and GPU nodes remain untested.

### Existing installations

The registered environments included older editable Brieflow installations. An editable installation reads from a separate source folder, so the recorded package version can become outdated. Keep earlier environments intact for ongoing work. None of the inspected records established a qualified 1.5.2 environment.

### Can a new screen be installed yet?

The December 23 review confirmed that Conda supports separate environments. The login account has permission flags consistent with a writable environment location and package cache. The assistant's restricted view alone could not establish that. We have not checked storage quotas, approved locations or access from a compute job.

The [installation guide](https://brieflow.readthedocs.io/en/latest/2.installation_analysis_setup.html) includes uv in the new environment. Leave base unchanged. Git appears in the software catalog, but the sampled compute session could not use it directly. Installation remains pending site and storage checks. No new screen or environment was created.

### Amarel operating guidance · December 24, 2026

Use the [Amarel User Guide](https://user-guide-f4258a.gitlab.io/) alongside lab rules. Prepare and submit work from the login node. Run analyses only in authorized compute allocations. The main CPU queue can interrupt jobs for higher-priority work. If a run stops, preserve its records and review the cause before considering a restart.

Request a single status check instead of leaving a queue display refreshing unattended. Published queue limits do not authorize a particular job count for your screen. Check space and file-count limits before a new project. Keep a verified copy of irreplaceable data outside scratch. See [monitoring](https://user-guide-f4258a.gitlab.io/jobs/monitoring/) and [storage policy](https://user-guide-f4258a.gitlab.io/accounts/policy/).

### Scheduler access check · December 24, 2026

The account checked matched the access rules for main, nonpre, gpu and mem. All four queues showed a two-minute default if no runtime is specified and a 72-hour maximum. Check the requested time before approving work. A submission limit includes queued work and does not tell you how many tasks can run together.

The [Amarel guide](https://user-guide-f4258a.gitlab.io/jobs/partitions/) limits the general GPU queue to one GPU in use per user. No GPU was reserved or tested. A matching account does not guarantee immediate access or authorize a run.

### GPU inventory · December 24, 2026

Amarel lists three GPU generations in the general GPU queue. A listed device may be busy or unavailable to your account. The login computer's software catalog cannot establish which driver and device a job will receive. No GPU was reserved or tested during this check. A hardware check and a later test of the individual screen environment answer different questions.

### Live GPU check · December 24, 2026

A separate short job confirmed access to one NVIDIA L40S with about 45 GiB of reported device memory. The job finished and released the GPU. The next allocation may provide different hardware. This check established device visibility only. Compatibility with the software for an individual screen remains untested.

### Where to keep files on Amarel

Use home for small personal files and approved software within quota. Keep original images, irreplaceable records and final results in approved persistent research storage with a verified independent backup. Confirm the lab's project allocation before relying on it. See the [Amarel storage guide](https://user-guide-f4258a.gitlab.io/filesystems/utilization/).

Use scratch only for replaceable temporary files. Inactivity and prolonged excess usage can both lead to removal. Weekly home and project snapshots cover up to four weeks and cannot replace a separate backup. Check both storage space and file counts before a new screen.

Use public information or artificial examples with Codex until the relevant data use is approved. File names, screenshots and logs can also disclose research information. See [Rutgers IT guidance](https://it.rutgers.edu/2026/10/15/important-free-or-discounted-ai-offers-and-rutgers-data/).

### Planning space for a new environment

The latest home quota check showed more available space after older environments were removed. Keep the remaining environments intact. Before creating a new one, compare current space below the soft quota with the estimated peak for installation, temporary files and package caches. Leave room for routine work. If that estimate is uncertain, confirm an approved persistent location first. A reduction in file count alone cannot predict the space a new environment will require.

### Lab storage plan for Amarel and Rutgers RDS

Keep the lab's long-term copies on [Rutgers Research Data Storage](https://it.rutgers.edu/research-data-storage/). Use Amarel scratch for temporary working copies. The supplied connection guide advises against running jobs that read or write directly on RDS. This plan does not require a dedicated Amarel project directory.

1. Before a run, confirm capacity and permissions for both locations. Verify the working copy against the retained original.
2. During a run, keep active data and intermediate results on Amarel. Preserve the original RDS copy.
3. After a run, retain the agreed results, quality reports and reproducibility records on RDS. Verify the transfer using file inventories and checksums where available. A finished job alone does not establish that the results are safely stored.
4. If verification fails, keep the working copies and report the discrepancy. Cleanup requires explicit approval. Scratch can be purged, so plan transfers promptly.

Check the lab's recovery arrangements and [Rutgers data suitability guidance](https://it.rutgers.edu/research-computing/research-computing-faqs/) before relying on RDS for a specific dataset. Keep share names and credentials out of chat and Git.

The RDS allocation is shared across the lab. Before a new screen, confirm current free space and account for commitments to other projects. Compare the remaining capacity with the additional data you plan to retain. Check Amarel scratch space separately for peak working storage.

### What a completed permission review means

All seven fictional examples received the expected decisions across two plugin versions. In the final example all requirements were satisfied. The result, `review_only`, means the assistant can summarize the evidence. It does not permit the assistant to act or prove that permissions are enforced by the software. See the [test summary](../development/phase-6a.md).

### How can two screens use the same version but different code?

Suppose you select screen Beta. Its software environment may still point to the copy of Brieflow used for screen Alpha. Both copies can show the same version number. An approval for Alpha covers only Alpha.

The [Phase 6B design](../development/phase-6b.md) proposes three findings. **Mismatch** means the evidence points to a different project or software copy. **Unverified** means a check is incomplete, outdated or needs review because files changed. **Consistent** means the supplied details agree. None grants permission to run an analysis.

Version 0.2.1 cannot check this automatically. If you are unsure which screen or environment is selected, pause and confirm both before proceeding. Keep private paths and project records out of chat.

### Which Brieflow revision belongs to my screen?

The Phase 6B.2 design compares three pieces of information.

1. The Brieflow revision selected for your screen.
2. The revision recorded in the screen's own repository.
3. The revision actually present in the screen's Brieflow folder.

For example, if the first two disagree and the folder is unavailable, the report should flag the disagreement and say that the third revision is unknown. Confirm which pairing was intended before changing anything. An older screen can be internally consistent even after a newer version becomes available.

These comparisons have been tested with fictional examples only. The installed plugin has no live repository check.

### Can the right Conda environment still use the wrong screen?

Yes. An editable installation points to a working copy of Brieflow. The environment can have the expected name and Python version while still pointing to another screen's copy. Python can also load code from a different location than the installation records indicate.

The Phase 6B.3 design checks which environment was intended, which Python is running and where the loaded Brieflow code came from. A check in a login shell cannot establish what a notebook or Slurm job used.

For example, suppose the installation points to Beta but there is no evidence about what Python loaded. The loaded copy is **unverified**. If Python demonstrably loaded Alpha instead of Beta, that is a **mismatch**. Pause and confirm the intended screen and environment before changing either installation.

These are fictional examples. Version 0.2.1 cannot inspect or repair environments.

### What if several checks disagree?

The Phase 6B.4 design gives two answers. Do the screen and software match the plan? What does the permission review allow?

Suppose the screen has a different Brieflow revision than expected, someone edited the local copy and the Python environment is unknown. The overall finding is **mismatch**. The report should also mention the edits and missing Python evidence. Confirm the intended revision first and preserve the edits for review.

Even if every permission check passed, this discrepancy would put the request on hold. Conversely, matching software cannot restore revoked approval. These examples use fictional records. The installed plugin cannot verify the screen automatically.

### Reading a fictional identity report

Read the first line for the permission decision. The remaining lines explain what agrees with the plan and what needs attention. This example comes from the Phase 6B.5 development tests.

```text
hold — project_identity — The evidence disagrees with the plan.
Fictional identity review — mismatch
Screen named in the scope record — Consistent
Software copies — Mismatch — screen revision. Local edits — screen files
Python environment — Unverified — Python version
Confirm the intended software copies and preserve local edits.
Compatibility and scientific quality were not tested. No execution rights granted.
```

Here the screen name agrees, but the screen repository contains a different revision than expected. Confirm which revision was intended before considering any changes. Keep the local edits for review. The Python version is still unknown.

A matching screen name cannot establish current approval. Even a fully consistent report with the outcome `review_only` grants no permission to run an analysis. The installed plugin cannot produce this report from a live screen.

### What the Phase 6B tests establish

The development tests covered all twelve combinations of the three identity findings and four permission outcomes. For example, two records that both say “unknown” about the Python version leave that version unverified. When the intended version is known and a different valid version is observed, the report flags a mismatch.

The examples use fictional records. They cannot tell you which copy of Brieflow your screen used. Version 0.2.1 still provides documentation and permission review only. No installation or environment change is needed for this milestone.

### Can I approve several actions together?

Yes. You can name several activities in one approval. The proposed review checks each activity separately against that approval.

For example, permission to check whether a job is running covers monitoring. Cancelling it requires coverage for cancellation. If you request both and only monitoring is covered, the combined review puts the request on hold and explains which activity lacks coverage.

Reading private information also needs permission, even when no file changes. A preview may write logs or change workflow state. The Phase 6C.1 examples illustrate how to review these requests. Plugin 0.2.1 cannot perform them.

### What happens if the target changes?

Suppose you approve transferring a particular summary to one destination. Changing the recipient or destination requires a fresh review, even if the summary stays the same. Similarly, approval to cancel one job does not extend to another submission that happens to have the same job number.

In the fictional tests, an approval for up to four CPUs can cover a request for two CPUs if every other condition is satisfied. A request for eight exceeds that limit. The example is not a recommended Amarel allocation.

These checks are under development. The installed plugin cannot verify targets, enforce resource limits or act on an approval.

### What happens when approval expires or is withdrawn?

Suppose you approve monitoring a job from 9 a.m. until noon. In the fictional review, monitoring can be considered at 9 a.m. At noon the window has closed. If you withdraw approval earlier, the old permission record cannot restore it. Continuing would require renewed approval and a fresh review.

After a disconnection, the proposed assistant would check the screen, job and current approval again. You would only need to renew approval if the existing permission no longer covers the work. Missing evidence must be resolved first.

Withdrawal of monitoring permission does not cancel a running job. Cancellation requires separate coverage. These examples describe the Phase 6C.3 design. The installed plugin cannot track withdrawals or control jobs.

### Can two small jobs exceed an approved limit together?

Yes. Suppose you authorize up to eight CPUs at once. Four are already in use and two more are committed. A new four-CPU request would bring the total to ten. The proposed review would flag the excess even if four CPUs are allowed for an individual job.

A failed job may already have used part of the time budget. A retry needs coverage for another attempt. A new job number does not erase earlier use or authorize extra memory.

For storage, check the working space and number of files on scratch separately from the space and file capacity needed for retained copies on Rutgers Research Data Storage. The lab shares 10 TB. Current free space and other commitments determine how much more can be stored.

These examples use fictional records. Plugin 0.2.1 cannot check live balances, reserve space, retry jobs or enforce resource limits.

### What happens if I disconnect or ask to pause?

A lost connection leaves the job's status uncertain. A job or its workflow controller may still be running. The proposed review holds another launch until the status is confirmed. It also holds a preview because the launcher can change workflow state.

“Pause all operations” includes monitoring. “Pause new work” leaves room for a separately authorized status check. Neither instruction cancels a running job. A cancellation request needs its own approval and confirmation of the exact job.

After a timeout or memory failure, preserve the logs and partial results. Review the cause and remaining resource allowance before considering a retry. If a transfer to permanent storage was interrupted, keep the working copy until the destination is verified.

These are examples of the proposed review. Plugin 0.2.1 cannot detect interruptions, stop jobs or recover an analysis.

### Why might two approved activities need separate reviews?

Suppose you approve copying an output to permanent storage and removing the working copy after verification. A proposed transfer cannot prove that the copy arrived. The Phase 6C model puts the combined request on hold. Confirm that the exact output was preserved before reviewing any separately covered removal. Keep the working copy if that evidence is missing.

The model also flags repeated submissions for the same work. Confirm whether the first request produced a job before considering another submission. A request to retry a failed job needs to identify the original attempt.

Phase 6C used fictional examples. Plugin 0.2.1 cannot enforce these checks or verify a transfer on Amarel.
