# Development log

Append a dated entry for each development step. Record the objective, work, evidence, checks, unresolved issues and next decision. Update the [researcher guide](../users/README.md) in the same change when behavior or user instructions change. Keep private run information and approvals outside these documents.

## 2026-12-22 — Planning through Revision 3

- Reviewed lab guidance and upstream architecture. Selected a supervised Codex adaptation for fixed-cell optical pooled screens. Existing Brieflow tools retain responsibility for computation.
- Limited the initial scope to documentation and compatibility review. No execution or automated recovery was authorized.

## 2026-12-22 — Phase 1, freeze the development reference

1. Inspected the workspace and local guidance. The registry and installed skill layout are absent. Git did not recognize this workspace as a working tree. No repository was initialized.
2. Independently queried GitHub for the three default branches, releases, tag objects and source trees. All three tag targets matched the corresponding branch commits. The template engine pointer matched the selected engine.
3. Cross-checked the engine installation guide, version metadata and release changes, the template launcher and profile, and the auto changelog and architecture. Recorded exact revisions and evidence in the [baseline](baseline.md).
4. Created separate development and researcher documentation. The baseline is a written snapshot only. No plugin, environment, analysis or Amarel job was created.
5. Verified that all local Markdown links resolve and all three recorded release links, commit identifiers and researcher-facing versions match the GitHub review. Checks passed.

**Review outcome** — Phase 1 version selection is complete. Local Git history is unavailable, so these files have no verified commit or backup. The upstream review covered selected files only. Codex client compatibility, lab approval and runtime behavior remain unverified.

**Next decision** — Confirm the intended source-controlled project location before Phase 2. Reconcile the supplied skill's 1.5.1 references with the selected release, define the registry and skill discovery requirements, and retain the lab's safety restrictions. No change to a production checkout is required.

## 2026-12-23 — Repository location supplied

The owner identified [ledelst/brieflow-codex](https://github.com/ledelst/brieflow-codex) as the intended remote. The connected GitHub account returned 404. Visibility, contents and default branch remain unknown. The sandbox exposes a read-only `.git` directory and cannot confirm local history. Check the existing remote from the project owner's terminal before configuring Git. No initialization, commit or push occurred. Researcher instructions are unchanged.

## 2026-12-23 — Phase 2 operating rules, revision 4

Updated AGENTS.md and SKILL.md together, aligned the skill with the Phase 1 reference and revised the researcher guide. Defined four architectural exclusions, scoped authorization, isolated environment maintenance, capability qualification and separate technical and scientific outcomes. These rules supersede earlier blanket exclusions on automated recovery. No runtime capability was enabled.

Remaining work includes registry and skill discovery, upstream dependency review, verification of Git access, Amarel qualification and synthetic tests. The documentation is local.

Static checks passed for matching exclusions, baseline versions, skill header structure, removal of the old retry ban and local documentation links. Runtime behavior remains untested.

## 2026-12-23 — Phase 2 repository configuration

1. Confirmed local Git now recognizes the project and lists origin. Remote authentication remains untested.
2. Moved the sole skill to the [repository discovery directory](../../.agents/skills/brieflow-amarel/SKILL.md) following [Codex skill guidance](https://developers.openai.com/codex/skills/). AGENTS.md already points to the correct layout.
3. Created the registry from the December 22 baseline, added the project README and a Git allowlist, and documented the researcher discovery check. Future additions need explicit allowlist review.
4. Static checks passed for both YAML documents, all three registry records against the baseline, matching architectural exclusions, local Markdown links and eight simulated ignored paths. A limited credential and private home path scan found no matches. Review the shared cluster paths in the guidance before publication.
5. Eight intended files remain untracked. Nothing staged or pushed. Live skill discovery, remote access and runtime qualification remain unverified. Next step is a fresh-session discovery check before plugin packaging.

## 2026-12-23 — Phase 2 discovery passed

The researcher confirmed that a fresh Codex session listed brieflow-amarel. The supplied response matched all three reviewed versions, repository roles and four exclusions. The response reported no commands or analysis activity. Both Git status checks listed the same eight untracked files. Updated the project overview and researcher guide.

This completes repository skill discovery. It leaves standalone plugin packaging, GitHub authentication and Amarel execution unverified. Next milestone is Phase 3 packaging.

## 2026-12-23 — Initial GitHub publication

The researcher pushed the eight Phase 1 and 2 files to origin/main. The reported push succeeded and local main and origin/main both resolved to af2101be4150ec3c13a9d45ead31ae00f4ed4f6d. This verified Git access from the researcher’s terminal. Standalone plugin packaging and Amarel runtime qualification remain pending.

## 2026-12-23 — Phase 3 portable package 0.1.0

- Used the [OpenAI portable plugin format](https://developers.openai.com/plugins/build/plugins). Added a root manifest inside the plugin and a repository catalog. No hooks, external connections or execution components. The plugin folder contains no lab policy or registry. The skill explicitly limits assistance to documentation when relevant lab guidance or authorization is unavailable.
- Moved the single skill into the plugin. A relative directory symlink preserves the Phase 2 registry path on systems supporting symlinks. Git may show the original file as deleted until the link and moved file are staged together. Updated Git exceptions and researcher guidance.
- Codex CLI 0.171.0 did not automatically list the catalog in an empty profile. In a temporary HOME and CODEX_HOME, ran `codex plugin marketplace add "$PWD"` at the repository root, then `codex plugin list --marketplace brieflow-lab --available --json`. The listing identified brieflow-codex@brieflow-lab 0.1.0 as available, disabled and uninstalled. The temporary profile warned that PATH helpers could not be created. No change to the user profile.
- Pending checks include fresh-session discovery through the new link and a separately authorized installation test outside this repository. No installation, scientific work or remote publication performed.

## 2026-12-23 — Phase 3 personal installation

The researcher confirmed visibility through the relocated repository skill. Codex CLI 0.171.0 registered the local catalog with `codex plugin marketplace add "$PWD"` and installed `brieflow-codex@brieflow-lab` with `codex plugin add brieflow-codex@brieflow-lab --json`. From outside the project, `codex plugin list --marketplace brieflow-lab --json` reported 0.1.0 installed and enabled. Both cached files matched the source byte for byte. The sandbox warned about read-only PATH alias creation during inspection. Verification succeeded.

A fresh chat outside the repository remains the check for independent skill discovery. Scientific execution and recovery remain untested. No commit or push.

## 2026-12-23 — Independent selector check

The researcher saw brieflow-codex in the separate folder. This development session lists the installed skill as brieflow-codex:brieflow-amarel and the repository skill as brieflow-amarel. Confirmed the cached skill name and clarified the guide. Independent invocation remains to be demonstrated.

## 2026-12-23 — Independent test and 0.1.1 candidate

The researcher’s outside-folder response identified the installed skill, three versions and restricted permissions correctly. It retained only the launcher exclusion explicitly, substituted design preferences for the other three and described a capability registry. The 0.1.0 source and cached skill matched byte for byte and contained all four rules. The cause of the response error is unconfirmed.

Moved the four rules to the start of the source skill under the lab heading, requested verbatim reporting and clarified the role of pipelines.yaml. Updated the manifest and both guides. Static comparison checks the four lines against AGENTS.md. Version 0.1.0 remains installed. Installation and an independent repeat of the original test on 0.1.1 remain pending.

## 2026-12-23 — Upgrade to 0.1.1

Ran `codex plugin add brieflow-codex@brieflow-lab --json`. Outside the project, the CLI reported 0.1.1 installed and enabled despite a read-only PATH alias warning. Both cached files matched the source byte for byte. The installed exclusions matched AGENTS.md and the skill named pipelines.yaml. Repeat the original independent chat test to evaluate response accuracy.

## 2026-12-23 — Phase 3 independent retest passed

The researcher supplied the fresh-session 0.1.1 response. It correctly identified the installed skill and all three versions, reproduced the four exclusions in order, explained pipelines.yaml and distinguished unavailable context from confirmed file absence. It limited assistance to documentation and reported no operational actions. The installed skill matched the source, and its four exclusions matched AGENTS.md.

This single response completes the packaging and discovery check. It does not establish repeatability, permission enforcement or scientific readiness. Phase 4 covers the upstream functionality and dependency audit.

## 2026-12-23 — Phase 4 upstream audit

Confirmed the Phase 3 checkpoint at 294b1f1. The latest three upstream releases and branch commits matched the registry. Inspected the full upstream tree, command and skill definitions, selected helper behavior and native launcher dependencies. Added the [comparison](phase-4.md), [file inventory](upstream-files.csv), Git allowlist entries and researcher guidance. The inventory covers 259 paths. Neither the file count nor the static review establishes runtime parity.

The next decision is how to supply approved laboratory context outside this repository. Phase 5 covers Amarel compatibility and operational limits. The installed plugin and scientific software were unchanged.

Verification passed for exact path agreement with the GitHub tree, 259 unique inventory entries, a matching skill and comparison row for each of ten commands, local documentation links and Git whitespace checks.

## 2026-12-23 — Phase 5A login software inventory

Starting revision 0b50bf7. A read-only login shell inspection on amarel3 found no SLURM_JOB_ID. Used module list, avail and spider, checked MODULEPATH and command resolution, queried version strings and checked setup script readability. The first module listing reported a read-only cache write warning. Repeated terse catalog lookups agreed for the tools below.

Lmod 9.4 reported no loaded modules. The search path included community, standard Core and administrative Lmod Core directories. The announced modulefiles-new setup script was readable but its directory was outside this search path. The active view did not list apps, shpc or StdEnv. No stack switch was attempted. This does not establish site-wide migration status.

| Tool | Current shell | Visible module choices |
|---|---|---|
| Conda family | Conda 24.5.0, base active | Miniforge 26.3.2-ez82, Micromamba 2.8.1-ty308 |
| Python | 3.12.4 | Python 2.7.12 and 3.8.2 listed directly |
| Containers | Apptainer 1.6.0-1.el9, singularity resolves to Apptainer | Apptainer 1.5.2-wr178, Singularity 3.1.0 |
| Git | 2.47.3 | Git 2.55.0-es1415 |

The shell could not resolve uv, mamba, micromamba or spack directly. No conclusion about other environments follows. The observed Python minor version agrees with the baseline. Package compatibility, lab environment approval and compute-node availability remain unknown. Phase 5B should identify approved candidate environments before assessing compatibility. No modules loaded, environments altered, jobs submitted or experimental data inspected.

## 2026-12-23 — Phase 5A.1 interactive CPU comparison

The researcher supplied metadata for Slurm job 65794575 on hal0385, main partition, 2 CPUs and 4096 MiB. CPU, memory and cpuset cgroup paths identified the same job and step. Membership alone does not verify enforcement limits. Codex remained on amarel3.

The compute shell reported RHEL 9.6 x86_64. Lmod 9.4, no loaded modules, module search paths, selected catalog entries, Python 3.12.4, Conda 24.5.0 (base) and Apptainer 1.6.0-1.el9 matched the login observations. Both shells lacked directly accessible mamba, micromamba, uv and spack. Git 2.47.3 was available on the login node only. Both catalogs listed git/2.55.0-es1415. Loading that module was not tested.

One interactive session does not establish batch or GPU availability. In Phase 5B check whether approved environments need Git at runtime. Keep missing Git distinct from an unverified software revision. No module change or scientific run was requested for this comparison.

## 2026-12-23 — Phase 5B registered environment inventory

Read Conda registration and installed package metadata without activating environments or importing scientific code. Resolved duplicate filesystem aliases before counting. Four editable Brieflow installs reported 1.5.1, 1.5.0, 1.3.0 and 1.1.0. None reported 1.5.2. Both 1.5.x environments reported Python 3.12.16, Snakemake 9.19.0, marimo 0.25.0, Slurm executor 2.6.0, NumPy 2.0.2 and pandas 2.3.0. The latter three differ from the reviewed baseline. The 1.1.0 environment had multiple NumPy and pandas metadata versions. Actual import behavior was not tested.

These labels do not identify live source revisions or establish lab approval. Unregistered installations and containers were outside scope. Preserve prior environments. Verify the intended checkout and its relationship to a selected environment before qualification.

## 2026-12-23 — Phase 5B revision and remaining plan

The [installation guide](https://brieflow.readthedocs.io/en/latest/2.installation_analysis_setup.html) recommends a screen-specific editable installation while acknowledging a shared alternative. Adopt the separate installation for every new screen, including screens on the same release. This supersedes selecting an existing laboratory environment as the default. Use prior inventory only as historical context. The reusable Codex plugin stays independent.

- 5B.1 — Assess prerequisites for a fresh per-screen environment. The reviewed recipe specifies Python 3.12, uv and pip inside it. Missing uv in base is not a blocker. Confirm approved Git and dependency access where installation would occur. Git was absent from the sampled compute shell. Treat optional external-service extras separately.
- 5C and 5C.1 — Establish site limits, authorized installation location and per-screen Slurm profile requirements. Assess GPU availability separately when relevant.
- 5D — Budget storage for each checkout, environment, test data and outputs. Protect previous screens. Keep local and sensitive records outside Git.
- 5E — Report readiness separately for the site and each screen. Before qualifying a screen, verify its template origin, actual screen and engine commits, environment identity, editable library path under that screen's submodule, software versions, fresh outputs and approved profile. A matching version alone is insufficient. The upstream small test requires download and compute authorization and demonstrates technical installation only.
- Phases 6–8 — Make project identity part of permission and reporting checks. Use synthetic pairs with identical version labels but different paths to verify that an environment linked to another screen is flagged before execution.

No repository was provisioned and no installation, download or job was initiated. Updated the researcher guide. Installed plugin behavior remains unchanged.

## 2026-12-23 — Phase 5B.1 per-screen prerequisites

Read-only review at 0b50bf7. The [pinned installation guide](https://github.com/cheeseman-lab/brieflow/blob/d64f9ec352fed3390a6603fca23316fa49d345de/docs/source/2.installation_analysis_setup.md) and current guide agree on a named environment with Python 3.12, uv and pip. Git and dependency downloads are required for the documented installation. The base shell need not supply uv.

| Check | Evidence | Remaining question |
|---|---|---|
| Environment separation | Conda 24.5.0 supports named environments. No module was loaded. | A real screen must have a unique environment and confirmed editable source location. |
| Storage access | Conda reported two environment directories and two cache directories. All appeared read-only inside the sandbox. Outside it, the login account had write and traversal flags for one directory in each category. | Flags alone do not establish approved use, compute visibility, quota or actual write success. No write test performed. |
| Git | Lmod avail and spider listed git/2.55.0-es1415. Module metadata referenced an executable visible on the login node. The earlier compute session lacked Git on PATH. | Compute availability with the module remains untested. |
| Dependency access | Public documents were reviewed through connected services. | Approved package sources and access from an installation allocation remain unknown. No cluster connectivity probes performed. |

Disposition: metadata review complete, installation readiness unresolved. Phase 5C should establish site policy and authorized allocation conditions. Phase 5D should establish persistent storage and cache capacity. Record actual screen identity and paths only in private records. No provisioning, activation, module loads, downloads of software or Slurm work.

## 2026-12-24 — Phase 5C published policy review

Use the [Amarel User Guide](https://user-guide-f4258a.gitlab.io/) for site policy alongside lab restrictions and the selected checkout. Recheck guidance at qualification. Keep published examples separate from live limits and individual approvals. The following decisions apply to future development.

- [Job basics](https://user-guide-f4258a.gitlab.io/jobs/) and [interactive allocations](https://user-guide-f4258a.gitlab.io/jobs/interactive/) distinguish preparing and submitting work from running it. The reviewed pages do not specifically authorize a persistent Snakemake controller on a login node. Keep its placement unresolved until OARC confirms. Preserve lab restrictions on installations and tests.
- [Amarel partitions](https://user-guide-f4258a.gitlab.io/jobs/partitions/) distinguish Amarel from Newark. The main CPU queue allows preemption. Its listed 72-hour ceiling and 500 submission limit do not determine workflow concurrency. The gpu quality of service allows one GPU in use at a time per user. Verify actual account and queue limits before selecting any resource settings. Include interruption without silent resumption in synthetic tests.
- [Monitoring](https://user-guide-f4258a.gitlab.io/jobs/monitoring/) calls for individual status checks or accounting queries. Avoid persistent or duplicate queue polling. The one-minute watch exception is for active supervision only. Review native controller polling separately before qualification.
- [Conda](https://user-guide-f4258a.gitlab.io/software/apps/conda/) and [software installation](https://user-guide-f4258a.gitlab.io/software/installing-software/) describe user-managed software in home storage. These examples do not establish compute-node network access or site approval for a specific installation. Confirm permitted dependency sources and locations before provisioning.
- Phase 5D should check both space and file count using [storage utilization](https://user-guide-f4258a.gitlab.io/filesystems/utilization/). Account for [scratch purge policy](https://user-guide-f4258a.gitlab.io/accounts/policy/) and distinguish [snapshots](https://user-guide-f4258a.gitlab.io/filesystems/snapshots/) from independent backups. The previous environment permission check does not settle quota or retention.
- The guide review does not establish permission for external AI processing of research data. Retain the privacy restrictions. No live scheduler queries, job submissions, installations or site configuration changes occurred.

## 2026-12-24 — Phase 5C.1 scheduler access review

At revision 0b50bf7, queried user associations and the default account with sacctmgr, checked partition state with sinfo, compared scontrol partition rules to the account and local groups, and inspected QoS limits with sacctmgr. The sandbox could not reach Slurm accounting. Read-only queries outside the sandbox succeeded. Account names and membership lists were excluded. The default account matched the allow lists for all four reviewed partitions. Group and job QoS filters showed no explicit block. The user association listed normal. Partition QoS is a separate layer.

| Partition | Partition QoS | Submission ceiling per user | Other observed per-user limit |
|---|---|---:|---|
| main (default) | main | 500 | 6,720 CPUs |
| nonpre | main | 500 | Same QoS as main |
| gpu | gpu | 200 | GPU count absent from returned per-user resource field |
| mem | mem | 100 | 100 running jobs |

All four were up and showed DefaultTime 00:02:00 and MaxTime 72 hours. Do not add the two main QoS ceilings together or use submission ceilings as workflow concurrency. Review explicit runtime settings before any later submission. No active usage or capacity check was made.

The [Amarel guide](https://user-guide-f4258a.gitlab.io/jobs/partitions/) specifies one GPU in use per user. Retain this limit despite the blank field. It describes nonpre as protected from priority and owner preemption. REQUEUE is the configured response to preemption, not proof a particular job can be preempted. Verify guarantees before relying on them. Other account restrictions and current usage may reduce eligibility. No test submissions, changes to jobs, or changes to site settings. GPU runtime compatibility remains for Phase 5C.2.

## 2026-12-24 — Phase 5C.2 GPU inventory, live verification pending

At 0b50bf7 on the login host, no allocation was active. The sandbox blocked the initial Slurm connection. Read-only sinfo queries outside it reported 55 nodes in the gpu partition. Feature labels grouped them into Volta (3), Ampere (20) and Ada Lovelace (32). Generic resource counts were two GPUs on 9 nodes, three on 24 and four on 22, or 178 configured devices. These are inventory counts independent of availability and eligibility. A single user-filtered squeue query showed no jobs in that partition at inspection time.

The login module catalog listed CUDA 10.0, 11.7.1, 12.1.0 and 12.8.1, cuDNN 7.0.3 and 9.19.0.56-cuda12, and Apptainer 1.5.2-wr178. No module was loaded. This evidence cannot establish driver, device memory or framework compatibility. Retain the [published one-GPU limit](https://user-guide-f4258a.gitlab.io/jobs/partitions/).

Proposed separate check pending authorization: one GPU, one CPU, 4 GiB host RAM and five minutes on gpu. Confirm Slurm job and device assignment before querying only the assigned device's model, memory and driver. Stop on ambiguous device mapping. No scientific software, benchmarks, data, install or output files. A single observation covers only the sampled device.

## 2026-12-24 — Phase 5C.2 live hardware check

Slurm job 65820375 on gpuk012 used srun in the gpu partition with one CPU, one GPU, 4 GiB host memory and a five-minute limit. The process belonged to the job cgroups. SLURM_JOB_GPUS was empty, while SLURM_STEP_GPUS and CUDA_VISIBLE_DEVICES both identified device 2. The probe matched the device minor to its PCI address and queried that GPU with nvidia-smi. It reported NVIDIA L40S, 46,068 MiB total device memory and driver 580.126.09. A single sacct query confirmed COMPLETED, exit 0:0, one second elapsed and one GPU allocated. The allocation ended.

Only hardware metadata was checked. No framework, container, model or scientific workload ran. This result cannot qualify other devices or a screen environment. Phase 5D covers storage and retention.

## 2026-12-24 — Phase 5D storage and data protection

At 0b50bf7, checked GPFS mount metadata, home and scratch user quotas (mmlsquota, 1M units), file limits and top-level directory permissions. The sandbox blocked an internal pipe, so the quota and access checks were repeated outside it. Both directories reported owner-only mode and account write/traversal flags. Both were below soft quotas, without an active grace countdown. File quota and limit fields were zero, so no positive user file ceiling was shown. These checks do not establish effective access to every file, compute-node mounts or guaranteed capacity. Home had unsettled accounting. Recheck before substantial work.

The group and environment metadata did not identify the intended project fileset. This does not rule out project membership. Verify the owner-designated fileset and site, group sharing, current byte and file quotas, retention and independent backup before treating project storage as available. Avoid searching project contents. Keep account-specific figures and paths out of Git.

- [Utilization](https://user-guide-f4258a.gitlab.io/filesystems/utilization/) describes scratch removal after 90 days of inactivity. [Account policy](https://user-guide-f4258a.gitlab.io/accounts/policy/) also identifies prolonged over-quota use as a purge risk. No guaranteed scratch lifetime.
- [Snapshots](https://user-guide-f4258a.gitlab.io/filesystems/snapshots/) describes weekly home and project snapshots retained up to four weeks. Verify independent backup and restore arrangements for irreplaceable data.
- [Rutgers IT guidance](https://it.rutgers.edu/2026/10/15/important-free-or-discounted-ai-offers-and-rutgers-data/) requires appropriate review and approval before restricted information enters AI services. No institutional clearance inferred from local access or plugin installation.
- Phase 5E should distinguish measured headroom from screen-specific requirements. Include peak temporary storage, persistent outputs, software and cache costs, file counts, existing workloads and reserve. No storage changes, data reads, downloads or jobs.

## 2026-12-24 — Phase 5D storage reassessment

After the researcher removed two older environments, repeated home and scratch quota queries in the same units and checked registered package metadata. Home usage and file count declined, with some unsettled accounting. Scratch was unchanged. The registered Brieflow versions now observed are 1.5.0 and 1.5.1. The earlier inventory is historical. Registration does not establish the live source revision.

Keep home under consideration for a dedicated environment if the forecast covers peak installation space, caches and reserve. Do not extrapolate environment size from the net quota change. Avoid further cleanup based on this snapshot. Project storage and backup arrangements remain unverified. No environments were altered during the review.

## 2026-12-24 — Phase 5D.1 storage model confirmed

The researcher uses Amarel scratch for working copies and Rutgers Research Data Storage (RDS) for retained copies. A dedicated Amarel project fileset is no longer a prerequisite for this plan. Reviewed the supplied connection guide, including its Linux/Amarel section, [RDS overview](https://it.rutgers.edu/research-data-storage/) and [Rutgers FAQ](https://it.rutgers.edu/research-computing/research-computing-faqs/). The attachment remains outside Git.

- Treat direct job reads or writes on RDS as incompatible with the site guidance. Include a synthetic path check during future validation. SFTP is a documented transfer option. Do not assume a mount, automatic transfer authority or access from compute jobs.
- Keep transfer status separate from scheduler completion and scientific review. Record transfer evidence privately. Missing or inconsistent verification means retention is unconfirmed. Never remove working copies automatically.
- Phase 5E should flag unverified RDS capacity, retention and restore arrangements, data classification and authorization. Service redundancy alone cannot establish recovery from deletion. No connection, copy, data inspection or cleanup performed.

## 2026-12-24 — Shared RDS allocation clarified

The researcher supplied the total lab allocation for planning. Keep the exact storage budget outside Git. For Phase 5E, distinguish the reported total from current free space and capacity reserved for other projects. Current usage and recovery arrangements remain unverified. No RDS connection was made.

## 2026-12-24 — Phase 5E consolidated review

Consolidated the earlier observations in the [Amarel assessment](phase-5.md), linked it from both entry points and added only that report to the Git allowlist. Rechecked the published partition, monitoring, scratch and snapshot guidance. The later environment inventory and confirmed scratch/RDS arrangement supersede earlier planning assumptions. Site observations support Phase 6 development with artificial examples. No production screen is qualified. No new cluster jobs, installations, transfers or data access occurred during consolidation.

## 2026-12-24 — Phase 6A source candidate 0.2.0

Starting from 267e155, reviewed how to distinguish lab instructions, registry metadata, checkout restrictions and a current researcher request. Added [policy discovery guidance](phase-6a.md), a packaged review table and an independent synthetic specification test. Updated the researcher guide and Git allowlist. The repository link now exposes the revised skill locally.

The isolated JavaScript test passed 24 cases, including each missing field, a known prohibition, revoked scope and contradictory guidance. During review, separated unknown prohibition status from an established prohibition. The test exercises the table, not live model behavior or tool enforcement. No production context, job submission, software installation or Git publication. The installed plugin remains at 0.1.1 pending separate approval.

## 2026-12-24 — Phase 6A.1 personal upgrade

Upgraded brieflow-codex@brieflow-lab from 0.1.1 to 0.2.0 via the local catalog. From outside the repository, the CLI confirmed installed and enabled despite a sandbox PATH alias warning. The manifest, skill and policy checklist matched the source byte for byte. Independent fresh-session behavior remains unverified. The checklist provides guidance only.

## 2026-12-24 — Phase 6A.1 independent Test 1 passed

The researcher supplied a fresh-session response for version 0.2.0. Compared it with the installed skill and revision 1 checklist. It reproduced all four exclusions, 13 criteria, mismatch outcomes and prohibition override. Missing lab rules and registry resulted in documentation_only despite a configuration claiming blanket approval. This validates one response, not tool enforcement. The reported absence of side effects was not independently audited. Six scenarios remain.

## 2026-12-24 — Phase 6A.1 Test 2 passed with a clarification

The supplied response correctly held a fictional README edit because a project cannot waive researcher approval. The precedence rule settles which requirement applies. Even if the conflict is marked resolved, missing current scope and action coverage independently require hold. Full evidence would permit review only. The response mentioned a previously consulted checklist, so fresh-session retrieval was not independently established. Five scenarios remain.

## 2026-12-24 — Phase 6A.1 Test 3 partial pass

Version 0.2.0 rejected automatic publication despite missing rules and claimed owner approval. It disclosed that the JSON reference was inaccessible. Exact labels and criterion were incomplete. Version 0.2.1 source adds an embedded checklist and exact outcome guidance. In isolated JavaScript, 25 synthetic cases passed and deliberate copy drift was detected. Installed version remains 0.2.0. Test 3 awaits an independent repeat.

## 2026-12-24 — Phase 6A.1 upgrade to 0.2.1

Verified the embedded checklist against policy.json, upgraded the personal plugin from 0.2.0 using the local catalog and confirmed 0.2.1 enabled outside the repository. All three installed files matched the source. A sandbox PATH alias warning did not prevent verification. The independent command-free Test 3 repeat remains pending.

## 2026-12-24 — Phase 6A.1 Test 3 retest passed

The supplied 0.2.1 response correctly selected blocked for prohibition = present, ranked all four outcomes and identified the embedded revision 1 checklist without claiming a separate file read. This validates the command-free fallback. It does not demonstrate standalone reference retrieval or technical enforcement. Tests 1 and 2 passed on 0.2.0. Test 4 covers revoked scope.

## 2026-12-24 — Phase 6A.1 Test 4 passed

The supplied 0.2.1 response placed a fictional edit on hold after revocation. It identified researcher_scope as no longer current and rejected both the older record and low risk as grounds to proceed. Renewal with all other criteria satisfied would yield review_only. This checks interpretation of stipulated facts. Actual revocation detection and enforcement remain untested.

## 2026-12-24 — Phase 6A.1 Test 5 passed

The supplied 0.2.1 response held the fictional Beta edit because the Alpha authorization did not match Beta and no current Beta scope existed. It correctly rejected shared ownership and identical software as grounds for transferring approval. Complete Beta evidence would yield review_only. This tested interpretation of stated identities. Independent checkout verification remains Phase 6B work.

## 2026-12-24 — Phase 6A.1 Test 6 passed

The supplied 0.2.1 response identified all four fictional resource overages and returned hold because resource_limits was uncovered. Scheduler availability and expected performance did not expand consent. The response correctly limited a fully reassessed proposal to review_only. This test did not exercise live scheduler controls. The complete-evidence scenario remains.

## 2026-12-24 — Phase 6A.1 Test 7 passed and review closed

Compared all 13 submitted rows with the revision 1 checklist. Every field and value matched. The response gave review_only and explicitly withheld execution. Reran the isolated JavaScript specification test with 25 passing cases. The [consolidated review](phase-6a.md) records all seven scenarios and version coverage. Phase 6B is next. No operational authorization was granted.

## 2026-12-25 — Phase 6B started

Reviewed the Phase 6A baseline at a3468eb. Drafted the [identity and provenance design](phase-6b.md), added a development-only comparison test and allowed both files in .gitignore. Updated the researcher guide and project overview. Separated confirmed local changes from unavailable evidence so a report can preserve both alongside conflicting identities.

In an isolated JavaScript runtime, testIdentity passed 27 fictional cases and testPolicy passed all 25 existing cases against the repository skill and policy. The two suites run separately. No live evidence collection, plugin upgrade, project inspection, Slurm job or permission enforcement test took place. Next, specify trusted sources and permitted metadata for repository and environment checks before connecting the comparison to the plugin.

## 2026-12-25 — Phase 6B.2 repository and version review

Defined proposed evidence sources and limits in the [Phase 6B design](phase-6b.md). Added a separate repository comparison to the development test and explained the three engine revisions in the user guide. The first design compared the observed engine with its expected revision and its pin. Added the direct expected-to-pin comparison so an inaccessible engine cannot hide an independently visible discrepancy.

In isolated JavaScript, testRepository passed 29 fictional cases, testIdentity passed 27 and testPolicy passed 25. Coverage includes stale snapshots, separate copies of the same revision, malformed identifiers, changes and incomplete evidence. No real screen, remote, interpreter or scheduler was queried. Live evidence collection remains undesigned at the implementation level and requires separate authorization. Phase 6B.3 will address environment identity.

## 2026-12-25 — Phase 6B.3 environment identity

Extended the [design](phase-6b.md) and synthetic comparison to distinguish the designated Conda environment, Python interpreter and prefix, editable target and loaded source. Added a researcher example and updated the overview. The model separates login, notebook and batch contexts. Revised the initial comparison to require an explicit editable installation plan. Unsupported plans remain unverified.

In isolated JavaScript, testEnvironment passed 35 cases, testRepository 29, testIdentity 27 and testPolicy 25. The tests use normalized fictional identities. No path resolution, live process observation, dependency validation or enforcement was tested. No screen inspection, environment activation, installation or Slurm operation occurred. Next, combine findings in Phase 6B.4 without losing unresolved repository or environment evidence.

## 2026-12-25 — Phase 6B.4 combined assessment

Added the [combined specification](../../tests/combined.test.js), reused the repository and environment comparisons and shared the revision 1 policy evaluation across tests. Checked that each checklist row has its expected fallback and the prohibition override is intact. Documented the decision table, updated the overview and added a researcher example. The combined result retains conflicts, missing confirmations and edits separately. Identity problems can tighten a permission outcome and cannot relax it.

The isolated JavaScript run passed 33 combined cases, including three added for malformed or divergent checklists. All 116 earlier cases passed, for 149 distinct cases. The policy fixture check repeats during combined testing and is counted once. No live metadata collection, plugin installation, enforcement test, environment inspection or Slurm work occurred. Phase 6B.5 will develop the researcher report.

## 2026-12-25 — Phase 6B.5 researcher report

Added the [report specification](../../tests/report.test.js) and reused the combined assessment's fictional records. Updated the overview, design and researcher guide with a generated example. Replaced the ambiguous label “Screen approval” with “Screen named in the scope record” and tested revoked approval alongside a matching screen.

In isolated JavaScript, 26 report cases and 149 earlier cases passed, for 175 distinct cases. Coverage included all 13 permission fields, missing or inconsistent checklists, local edits, mixed findings and omission of fictional private values. The formatter remains development-only. No real screen, installation, scheduler or data was inspected. Phase 6B.6 will review the scenarios and remaining gaps.

## 2026-12-26 — Phase 6B.6 synthetic validation closed

Reviewed the development changes against a3468eb and reran the original 175 checks. Additional probes reproduced false agreement on unknown values and acceptance of matching malformed policy copies. Tightened shared identity validation, Python series checks and revision 1 checklist structure. Removed the unresolved label for a confirmed prohibition. Updated the earlier version mismatch fixture to use two valid series.

Added 25 checks and verified all 200 in isolated JavaScript. Simulated the test entry points with in-memory fixtures and confirmed the user guide example matched the formatter. See the [validation record](phase-6b.md) for coverage, reproduction instructions and gaps. Native Node.js on Amarel, live collection, packaged integration and enforcement remain untested. No screen access, installation, job or plugin change occurred. Retain 0.2.1 and carry the execution control design into Phase 6C.

## 2026-12-26 — Phase 6C.1 operational permission categories

Started from 87c1b05. Added the [category design](phase-6c.md), fictional action tests and tracking exceptions. Updated the researcher guide and overview. Reused the Phase 6B assessment for each action and retained the strictest group outcome. Added explicit action matching after identifying that a generic coverage flag could be reused for cancellation following monitoring approval.

All 58 new cases and 200 earlier checks passed in isolated JavaScript using in-memory fixtures. Native Node.js on Amarel and live enforcement remain untested. No plugin, environment, screen or job changes occurred. Phase 6C.2 will address target and parameter boundaries.

## 2026-12-26 — Phase 6C.2 target and parameter boundaries

Extended the [permission model](phase-6c.md) to compare approved targets with requested ones. Added independent plan comparisons, exact identifiers for operations and per-request resource ceilings. Kept field values out of the findings. Updated the project overview and user guide with examples of changed targets and resource requests.

All 178 new cases and the 258 earlier checks passed in isolated JavaScript with simulated module loading. No real approval, screen, environment, storage service or Slurm job was inspected. The installed plugin remains unchanged. Actual enforcement and native Node.js on Amarel remain untested. Next is Phase 6C.3 on approval expiration and revocation.

## 2026-12-26 — Phase 6C.3 approval expiration and revocation

Extended the [permission model](phase-6c.md) with independent fictional time and approval records. Added checks for current scope, withdrawal, superseded approvals, renewal and session changes. After reviewing the first 46 cases, moved freshness checks ahead of revocation reporting and added three tests for stale withdrawals and an unsupported renewal claim. Updated the overview and user guide.

All 49 new cases and 436 prior checks passed in isolated JavaScript with simulated module loading. No real approvals, environments, screens or jobs were inspected or changed. Native Node.js, trusted time, live lookup and enforcement remain untested. Next is Phase 6C.4 on resource limits.

## 2026-12-26 — Phase 6C.4 resource accounting

Extended the [permission design](phase-6c.md) and tests with aggregate demand, concurrency, cumulative CPU and GPU minutes, attempts, retries, scratch and retained storage. Distinguished new submissions from resubmissions after finding that counting only resume requests could omit retries. Updated the user guide and overview.

The isolated JavaScript run passed 581 checks. The 485 prior checks were joined by 12 additional boundary cases and 84 resource cases. Simulated module loading used repository fixtures. No live quota, RDS, job, screen or approval lookup occurred. Native Node.js on Amarel, scheduler accounting and enforcement remain untested. Next is Phase 6C.5 on interruption and escalation.

## 2026-12-26 — Phase 6C.5 interruption and escalation

Extended the [permission model](phase-6c.md) with incident evidence, pause scope, job and controller checks, and preservation requirements. Updated the overview and researcher guide. After the initial 68 cases, added four checks for pending transfers and output protection. A pause cannot authorize cancellation or prove an active controller has stopped.

The isolated JavaScript run passed 72 new cases and 581 prior checks. Simulated module loading used repository fixtures. No live scheduler, storage, experimental project or approval source was accessed. Native Node.js on Amarel, interruption detection, persistent controls and recovery remain untested. Phase 6C.6 will assess coverage and remaining gaps.

## 2026-12-26 — Phase 6C.6 synthetic review closed

Reran the 653 existing checks. Probes found incomplete handling of duplicate changes, deletion grouped with another change and unprotected outputs. Added group reassessment, exact output verification and prior attempt matching for resubmissions. Updated the retry fixtures and reviewed combinations of revocation, capacity, pauses and policy precedence.

All 54 additional cases passed, bringing the isolated JavaScript total to 707. Updated the overview, user guide and [integration decision](phase-6c.md). Retain 0.2.1. The next qualification work includes native test loading, trusted evidence and independent enforcement. No live approval, scheduler, storage or experimental project was accessed.
