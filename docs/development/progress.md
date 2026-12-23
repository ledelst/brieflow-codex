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
