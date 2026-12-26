# Phase 6B · Project identity and software provenance

Design review and synthetic specification, December 25, 2026. Baseline [a3468eb](https://github.com/ledelst/brieflow-codex/commit/a3468eb33306553eeac143ff7b651a5d3434db5e). The 0.2.1 plugin has no independent identity inspector. This design leaves the installed plugin, its policy and real projects unchanged.

## 6B.1 — What identifies a project?

A project name, owner, folder label or software version may be shared. Even two clones at the same commit can belong to different workspaces. Compare the project named in the current request, the scope of the authorization and the selected checkout. Keep the permission decision separate from the evidence about what is present.

| Evidence | Compare with | Insufficient alone |
|---|---|---|
| Project identity | Independently established project reference and the project covered by scope | Screen nickname or registry entry |
| Repository and checkout | Stable repository identity and designated working copy | Folder name, branch or remote display name |
| Software | Full screen revision, recorded engine revision, actual engine revision and local change state | Package label or latest upstream release |
| Environment | Designated environment, actual interpreter environment and software source location | Conda prompt or environment name |
| Evidence context | Same project and current review session, with known provenance | Old status report, approval text in a file or self-asserted verification |

The [registry](../../pipelines.yaml) records development references. It cannot identify a particular screen. A previously approved older revision can be internally consistent even when it differs from the registry. Qualification remains a separate decision.

## 6B.2 — Repository and version review

**Current boundary.** Version 0.2.1 permits authorized lab metadata review of the designated AGENTS.md and pipelines.yaml. The [baseline](baseline.md) supplies historical version evidence. This specification adds no live inspection permission. The following sources are proposed for a future, separately authorized review.

| Question | Proposed evidence | Limit |
|---|---|---|
| Which screen is intended? | Current researcher selection compared with a private, independently maintained lab record linking the project, repository, working copy and selected revisions | If the mapping is unavailable, leave identity unverified. Check permission separately. |
| Which copies are present? | Authorized repository identities and resolved working roots for the screen and nested engine, compared separately with the designated pair | A local remote name, URL or folder alone cannot prove origin. Stop at an unexpected boundary or unresolved link. |
| Which screen revision is selected? | Full commit at the screen checkout's HEAD | A screen can have its own commits after creation from the template. A branch name is optional. |
| Which engine does the screen specify? | The committed submodule entry for `brieflow` in that exact screen commit | A staged update, release tag or registry entry cannot supply a missing pin. |
| Which engine is checked out? | Full commit at the independently identified engine root | Leave unknown if the submodule is unavailable. Never substitute the parent repository's commit. |
| Has either working copy changed? | Separate summaries for each copy covering staged, unstaged and relevant untracked changes | Record only aggregate states. If coverage requires inspecting unauthorized files, report unknown. |

### Proposed review procedure

1. Establish the expected identities independently of the observed checkout. Bind the review to a fresh session. A collector must associate observations with that session and confirm the roots and revisions stayed stable through collection. Discard stale or mixed snapshots and restart review after changes.
2. Limit any future inspection to approved local metadata. Do not fetch, initialize submodules, refresh the index, run project code or enumerate data directories. If side effects or access cannot be bounded, leave that check unverified.
3. Compare the selected screen commit with its expected commit. Compare all three engine pairs independently, using the expected revision, committed pin and checked-out revision. Preserve a known discrepancy even if the third value is missing. The synthetic model accepts full lowercase 40-digit hexadecimal identifiers for the reviewed format and rejects all-zero placeholders. Format checks alone cannot establish a commit's existence.
4. Report local edits separately from missing evidence. Keep full identifiers, observation time, source and review context in approved private records only. Shared reports give categories, findings and next steps. Evaluate environment, release currency, qualification and authorization separately.

**Fictional example.** The screen revision agrees. Its committed engine revision differs from the one selected for this review. The engine copy is inaccessible. Report `mismatch` and flag the actual engine revision as unverified. Confirm the intended pairing before considering any changes.

The development test assumes trusted, normalized inputs. Its session and stability fields simulate collector behavior. They provide no authenticity guarantee. Repository consistency alone cannot establish which software the interpreter uses.

## 6B.3 — Which Python and Brieflow copy belong to this screen?

**Scope.** The [Phase 5 inventory](phase-5.md) recorded earlier editable installations. Preserve them. This design models one designated Conda environment with an editable installation per screen. The fictional plan uses the [reviewed Python 3.12 series](baseline.md). The selected engine's requirements determine the actual plan. Matching a stipulated series alone says nothing about whether the engine supports it.

The [synthetic test](../../tests/identity.test.js) compares three independent records. A private plan identifies the intended screen, environment and engine checkout. The repository observation supplies the screen and actual engine checkout from 6B.2. A runtime observation describes one specific process context. These records are fictional. The test does not obtain evidence or authenticate its origin.

| Question | Evidence proposed for a future authorized review | Decision |
|---|---|---|
| Is this the intended session? | Review identifier, target context and stable observations | Discard unrelated or unstable runtime evidence. A login shell, notebook kernel and batch job each require separate evidence. |
| Which environment is active? | Resolved Conda prefix, meaning the environment's directory, and the running Python interpreter's own prefix | Compare each with the designated prefix and with each other. A prompt label cannot resolve a conflict. |
| Which Python is running? | Interpreter identity and major/minor version from that process | Compare both with the plan. Matching versions alone cannot identify the interpreter. |
| Which code does the installation reference? | Installation type and independently resolved editable source root | Compare with the designated engine copy. A missing installation requirement or unsupported plan stays unverified. |
| Which code actually loaded? | Source of the loaded Brieflow code mapped to its owning checkout | Compare with the designated source, editable target and observed engine checkout. Metadata alone cannot establish this. |

Normalize locations to independently established identities before comparison. Resolve aliases only within authorized boundaries. If a mount is inaccessible, a link is ambiguous or several origins are possible, leave the affected observation unknown. Never match path suffixes. Use only categories in shared reports. Keep paths, identifiers and raw environment details private.

**Handling gaps.** If the repository observation is stale, discard it and retain any independent current runtime discrepancy. If only the editable target is known, leave the loaded source unverified. A consistent environment result covers identity only. Carry forward the separate 6B.2 revision and local change findings. Dependency compatibility, package versions, runtime behavior, qualification and permission still require separate review.

**Access boundary.** This step does not activate environments, launch Python, import packages, examine installations or query Slurm. Version 0.2.1 provides no live inspector. A future design needs authorized sources for process evidence and a way to associate each observation with its review context. Do not start a process to fill an evidence gap during documentation review.

## 6B.4 — Combining identity and permission evidence

The [combined specification](../../tests/combined.test.js) uses one fictional screen plan. It checks the project named in the scope record against the selected project and passes the same plan and repository observation to the 6B.2 and 6B.3 comparisons. The detailed comparisons cover the original 6B.1 fields. The early overview test remains a regression check.

Discard stale evidence within each source. For example, a login shell observation cannot stand in for a batch process. A current screen revision conflict still counts if the batch observation is missing. Keep three lists of category names, one each for contradictions, missing confirmations and known local edits. Omit all raw values. Several categories can describe the same discrepancy.

| Finding | Meaning | Smallest next step |
|---|---|---|
| mismatch | Current evidence contradicts expected identity | Identify the conflicting category and ask which project or environment was intended |
| unverified | Evidence is incomplete, stale, changed or inaccessible | Identify the missing confirmation without claiming a mismatch |
| consistent | All required comparisons agree for the supplied evidence | Continue the remaining independent policy review |

Preserve both missing and contradictory findings. Give mismatches priority in the summary. A consistent synthetic comparison never satisfies a real authorization criterion. For a real review, identity must be independently confirmed before treating project_identity as matched. Keep the [Phase 6A outcome order](phase-6a.md). A known prohibition still wins, missing lab guidance still limits help to documentation, and otherwise unresolved identity requires hold. Check researcher scope separately, even after correcting identity.

| Independent Phase 6A outcome | Consistent identity | Unverified identity or mismatch |
|---|---|---|
| blocked | blocked | blocked |
| documentation_only | documentation_only | documentation_only |
| hold | hold | hold |
| review_only | review_only | hold |

The policy fixture represents the reviewed revision 1 checklist. The tests model missing, malformed and divergent checklist evidence as unavailable. A known prohibition still results in blocked. The scope record identifies the covered project only. Researcher authority, revocation, qualification and all other policy criteria remain independent. The model cannot authenticate records, enforce restrictions or authorize execution.

## 6B.5 — Researcher report

The [report specification](../../tests/report.test.js) recomputes the assessment from the fictional records used in 6B.4. It checks the policy fixture against the embedded checklist before formatting. A missing or invalid fixture leaves checklist evidence unavailable. A known prohibition still wins.

1. Start with the exact permission outcome and deciding field. Give the most restrictive reason or the smallest next decision. List the remaining unmet criteria when available.
2. State the separate identity finding. Summarize the screen named in the scope record, the software copies and the Python environment. A matching screen name says nothing about whether approval remains current.
3. Preserve discrepancies, unavailable evidence and local edits together. Use fixed category descriptions. Never reproduce paths, project names, revision values, approval text or arbitrary notes. An unmapped identity category stops formatting.
4. State the limits on compatibility, scientific interpretation and execution. No live verification occurs. See the [researcher example](../users/README.md#reading-a-fictional-identity-report).

The tests check decision precedence, missing evidence, mixed findings and omission of synthetic private values. They exercise a development formatter only. Privacy checks cover the tested examples and do not establish a general disclosure control.

## 6B.6 — Validation and integration decision

The [synthetic specification](../../tests/identity.test.js) uses fictional labels for independently obtained identities, revisions and resolved locations. It exercises comparisons and redacted findings without any filesystem, process or network access. It assumes current evidence only inside its artificial examples. It is neither a trusted evidence collector nor a plugin command.

**December 26, 2026.** Close the synthetic design review. Retain plugin 0.2.1. The report format and examples are ready for documentation review. The comparison code remains a development test. Its inputs assume trusted observations and cannot establish live identity.

| Test file | Checks | Coverage |
|---|---:|---|
| [policy](../../tests/policy.test.js) | 25 | Permission criteria, defaults and precedence |
| [identity](../../tests/identity.test.js) | 27 + 29 + 35 | Basic identity, repository and environment comparisons |
| [combined](../../tests/combined.test.js) | 37 | Cross-source evidence and policy integrity |
| [report](../../tests/report.test.js) | 47 | Report wording, privacy examples and decision combinations |

All 175 prior checks passed before the additional probes. Matching placeholder strings could yield review_only. Identically malformed checklist copies could also pass. The comparisons now reject common placeholder labels and require a numeric major.minor Python series. Revision 1 requires five top-level fields and three entries in each check. A known prohibition no longer appears as an unresolved permission question.

The 25 added checks cover the twelve identity and permission combinations, seven matching placeholders or malformed values, a missing plan, mixed evidence and four malformed policy scenarios. Counts represent test cases, including overlapping coverage. The earlier Python mismatch test now compares two valid series. The researcher guide example matched the generated text.

### Reproducing the synthetic checks

In a suitable development environment with Node.js, run these from the repository root. Each file prints its own counts. The identity file prints three counts.

```bash
node tests/policy.test.js
node tests/identity.test.js
node tests/combined.test.js
node tests/report.test.js
```

This review used isolated JavaScript with the repository fixtures supplied in memory. It exercised the functions and simulated module entry points. Native Node.js execution and file loading on Amarel remain untested.

### Before live integration

1. Establish an approved source for the private screen mapping, limit metadata access and bind each observation to a current review and process. Placeholder filtering alone cannot establish authenticity.
2. Qualify a separate read-only collection method with disposable test copies. Verify aliases, inaccessible mounts, local edits, stale observations and different process contexts. Check for unintended writes and disclosures.
3. Validate the packaged behavior outside the development repository, including unavailable guidance, revocation and redaction. Recheck the supported software baseline before qualification. Preserve independent execution controls for Phase 6C.

No live collection or execution is authorized by this review.
