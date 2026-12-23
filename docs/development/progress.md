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
