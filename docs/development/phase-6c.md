# Phase 6C · Operational permissions

## 6C.1 — Classifying requests

December 26, 2026. Starting point [87c1b05](https://github.com/ledelst/brieflow-codex/commit/87c1b05aa17835f373fd056cbe3bc35d34f7534b). The [development test](../../tests/permissions.test.js) models fictional requests. Plugin 0.2.1 still supports guidance and permission review only.

### What would the request do?

One action may have multiple effects. The table describes the example requests in the test. Actual scope depends on the specific target and consequences.

| Category | Example | Evidence to review |
|---|---|---|
| Guidance | Explain supplied instructions or draft a fictional issue | Keep to supplied, shareable information |
| Inspection | Check designated metadata or monitor a job | Named target and permitted observations |
| Private data | Read a private summary | Permitted data and disclosure boundaries |
| Change | Edit development notes or install a dependency | Authorized location and permitted changes |
| External access | Retrieve a dependency | Approved source and download scope |
| Compute | Submit work or preview a launcher | Approved resources, costs and possible state changes |
| Job control | Cancel or resume work | Specific operation, job identity and stop conditions |
| Disclosure | Transfer private files or push code | Explicit destination and permitted contents |
| Destructive change | Delete test output | Explicit approval for the exact target |
| Excluded | One of the four [lab exclusions](../../AGENTS.md#architectural-exclusions) | Always blocked |
| Unknown | Unrecognized action | Clarify the action before reassessment |

The [baseline](baseline.md) documents possible launcher side effects. A preview can change state. Reading private information needs its own review even when files remain unchanged. External access and disclosure are separate considerations.

### How the review works

1. Represent each proposed operation separately. One researcher decision can cover several named actions. Each needs its own matching coverage in the model. General explanations remain available under documentation-only restrictions.
2. Compare the proposed action with its fictional scope entry. Missing coverage or an unknown action leaves the action criterion unsatisfied. Preserve a known prohibition even if the checklist is unavailable.
3. Apply the [combined review](phase-6b.md) to each action. Keep each outcome and summarize the group using the strictest result in order of blocked, documentation_only, hold and review_only. A group result never authorizes partial execution.
4. All cases return executionPermitted set to false. The test cannot invoke a command or enforce a restriction on other tools.

### Validation and gaps

The 58 cases include all four exclusions, missing records, mixed requests, unknown actions, revocation, excess resources and reuse of a monitoring record for cancellation. In a suitable development environment the test entry point is `node tests/permissions.test.js`. This review ran in isolated JavaScript with simulated module loading.

The examples assume correctly identified actions and independently supplied evidence. They cannot interpret arbitrary commands, authenticate approval, verify targets or detect additional effects. Phase 6C.2 extends the model to changes within the same action type. Later work covers expiry, revocation, resource limits, interruption and enforcement tests. No live capability has been qualified.

## 6C.2 — Targets and parameters

December 26, 2026. The [permission tests](../../tests/permissions.test.js) now compare separate fictional approval and request records. Each operational example must match the covered action, project and working copy. Project, working copy, environment and revision must also agree with the selected plan wherever they apply. A request cannot establish its own approval.

| Action | Additional details compared |
|---|---|
| Inspect metadata or read a private summary | File identity and, for private summaries, permitted data |
| Edit development notes | File identity and specific edit |
| Install a test dependency | Designated environment, versioned package and source |
| Preview or submit | Cluster, environment, partition, configuration, output and resource ceilings |
| Monitor or cancel | Cluster, job identifier and particular submission |
| Resume | Both job and compute details |
| Transfer private files | Permitted data, source, destination, recipient and transfer mode |
| Push code | Revision, destination and branch |
| Delete test output | Exact output identity |

The two guidance examples cover supplied text only. Adding an operational parameter requires reassessment. The four exclusions still override other conditions. The model returns the names of unresolved fields without their values. A group retains each action's findings.

### Exact matches and ceilings

The examples use opaque fictional identifiers. Missing, extra or changed parameters require review. A matching file identifier does not cover a different edit. Identical job numbers on separate clusters or different submissions do not match. Identifiers stand for independently established identities. The model does not resolve paths or parse real job identifiers.

Only the illustrative numeric limits use a ceiling comparison. CPU count, memory in MiB and minutes must be positive integers. GPUs and scratch in MiB may be zero. All must be safe integers within the corresponding limits. These units and examples are design choices, not Amarel defaults. A smaller request still needs all other checks. Changes to the approved limits themselves require reassessment.

### Validation and remaining work

The isolated test run passed 178 new cases and 258 prior checks. Each operational field was changed in the request and independently omitted from approval. Further cases include invalid numbers, matching targets that disagree with the plan, unrecognized parameters, multiple transfer discrepancies and decision precedence.

This development model accepts normalized fictional records. It cannot independently identify an action's effects, authenticate approval, verify destinations, resolve aliases or prevent a target changing after review. It makes no tool calls. Phase 6C.3 addresses expiry and revocation. Phase 6C.4 should address cumulative use, concurrency and enforcement separately from these single-request comparisons.

## 6C.3 — Is approval still current?

December 26, 2026. The [synthetic permission tests](../../tests/permissions.test.js) add a separate lookup for each operational action. The examples assume one current scope entry per project and action, supplied by an independent source. A lookup can restrict a review. It cannot override missing researcher approval or another failed check.

| Lookup status | Meaning | Next decision |
|---|---|---|
| current | The entry matches the review and its time window | Keep all independent checks |
| pending | The start time has not arrived | Reassess when the window opens |
| expired | The end time has arrived or passed | Seek explicit renewal if work is still needed |
| revoked | Current evidence records withdrawal | Stop considering new operations under that approval |
| superseded | The approval identifier differs from the current entry | Verify which approval applies |
| scope_changed | The recorded bounds differ from the current entry | Reassess the revised scope and requested parameters |
| reassess | Interrupted review or changed session | Establish fresh review context |
| unverified | Stale, missing, conflicting or invalid lookup evidence | Resolve the evidence gap before relying on it |

The model uses integer UTC seconds. The start is inclusive and the end exclusive. The simulated lookup must be from the same session and instant as the decision. These are test conventions. They establish no real approval duration, required clock precision or institutional policy. A stale revocation leaves the current status unverified and still prevents reliance on the old record.

Renewal uses a new approval identifier in the examples. An assertion of renewal cannot replace current evidence. On resumption, reassess identity, scope, time and limits. A still-current approval can survive a session change once fresh evidence is available. Check the approved limits exactly against the current entry before testing the request against those ceilings. A changed limit needs review even if the request fits both values.

Every non-current lookup leaves researcher_scope unsatisfied. The Phase 6A precedence rules still apply. Per-action results preserve a partial withdrawal within a group. No result allows execution, starts a timer or changes a running job. Cancellation has its own permission requirements.

### Validation and limits

49 new cases cover time boundaries, invalid clocks, conflicting entries, revocation, renewal, changed limits, interruptions, grouped requests and policy precedence. All 436 prior checks also passed in isolated JavaScript.

The tests assume a trustworthy clock and a complete, current lookup. They cannot detect replay of an entire fictional context, authenticate a researcher, query a live approval service or handle changes between review and execution. No real approval store was created. Phase 6C.4 will address cumulative limits. Phase 6C.5 should distinguish suspension of new work from intervention in existing jobs.

## 6C.4 — Resource accounting across requests

December 26, 2026. The [development tests](../../tests/permissions.test.js) compare each request with its approved bounds and the combined demand with a separate fictional budget. The model assumes a single project, accounting period and current review. None of the example quantities are Rutgers limits or recommendations.

| Question | Quantities compared |
|---|---|
| Does each request fit? | CPUs, memory in MiB, GPUs, wall time in minutes, peak additional scratch MiB and file count per allocation. Transfers have separate retained MiB and file ceilings. |
| Could all proposed work overlap? | Sum jobs, CPUs, GPUs and memory alongside existing concurrent usage and reservations. Count each modeled compute item as one allocation, including previews conservatively. |
| Does the period budget fit? | Add proposed attempts, retries and CPU/GPU minutes to consumed amounts and remaining commitments. Multiply each allocation's units by requested wall minutes before summing. |
| Is there room for the files? | Check peak additional scratch and retained storage separately, in both MiB and files. Retained space applies to a separate transfer, never direct job access to RDS. |

### Evidence and decisions

- Require a complete accounting snapshot matching the review time, session, project, period and applicable cluster or transfer destination. A real source would need to reconcile all jobs and commitments. Pending and active work must be counted exactly once per quantity.
- For each quantity require new demand to fit the limit less usage and outstanding reservations. For storage also require it to fit current free capacity less the safety reserve and outstanding commitments. Free capacity already reflects existing files. The lab's total RDS allocation cannot establish this value.
- Use nonnegative safe integers. Missing, invalid or stale evidence and arithmetic overflow prevent a complete review. Return separate lists of unknown and exceeded quantities. A group with unresolved resource checks stays on hold unless a higher-priority restriction applies. Monitoring and cancellation do not consume modeled compute allowances. A proposed cancellation never releases capacity in advance.
- Preserve consumed time from failed attempts. A resume and an explicitly identified resubmission each consume an attempt and a retry. An initial submission approval does not cover a retry. Reassess any resource increase against both action-specific approval and aggregate limits. No automated adjustment, submission, transfer or cleanup follows.

### Scope and validation

The snapshot and requests are normalized fixtures. Limits must already reflect applicable site, allocation and researcher constraints. The model does not query Slurm, resolve job arrays, expand a workflow into jobs, infer retries from job history, confirm quota counters or validate billing. It assumes all potentially overlapping allocations are represented separately. Simultaneous reviewers could rely on the same free capacity. A live design would need fresh reconciled evidence, reservation coordination and independent enforcement before any operation.

The isolated run passed 84 resource cases plus 12 additional boundary cases. Coverage includes exact ceilings, a one-unit excess, stale evidence, incomplete storage records, combined requests, retry classification, unauthorized memory expansion and policy precedence. Run the development test entry point described in 6C.1 in a suitable development environment. Phase 6C.5 will address interruptions and escalation.

## 6C.5 — Interruptions and escalation

December 26, 2026. The [synthetic permission model](../../tests/permissions.test.js) adds a review of unresolved incidents before assessing an operation. It assumes a single selected work context and independent, current observations. An interruption creates no authority to intervene.

| Situation | Decision and next question |
|---|---|
| Researcher pauses all operations | Hold every operational request, including monitoring. Confirm the scope of any later instruction to resume. |
| Researcher pauses new work only | Hold launches, retries and changes. Review monitoring or cancellation separately only if requested and independently covered. Clarify ambiguous instructions. |
| Approval lost or session interrupted | Stop considering new actions under the affected scope. Recheck approval, screen, job and resource evidence in a fresh review. |
| Controller active, lock present or state uncertain | Hold launch and preview. Reconcile controller, job and lock evidence through separately permitted checks. Preserve the lock. |
| Pending, running, completed or unknown job | Avoid duplicate launches. A lost connection cannot establish job termination. A completed job still needs technical and scientific review. |
| Memory exhaustion or timeout | Preserve diagnostic evidence. Determine which limit was reached and reassess any revised request against both individual and aggregate limits. |
| Other failure or cancellation | Establish the cause and researcher intent before reviewing recovery. Preserve the failure record, logs and partial outputs. |
| Storage unavailable or full | Hold affected writes. Recheck capacity, commitments and file counts. Never infer permission to clean up. |
| Transfer pending or uncertain | Reconcile the destination and protected outputs before repeating a transfer. Keep the source until preservation is verified. |

### Review mechanics

Each operational review returns fixed escalation categories. Applicable concerns accumulate. Missing, incomplete or stale incident evidence requires refreshed observations. An unresolved concern makes stop_conditions unsatisfied. A known prohibition or missing policy evidence retains precedence. General documentation remains available.

A recovery example needs an identified failed or cancelled attempt, a reviewed recovery decision, protected evidence and outputs, clear controller and lock status, adequate storage and all ordinary permission checks. The model treats a completed job as requiring reconciliation before another launch for the same work. A separate cancellation review requires matching cluster, job and submission plus evidence of a pending or running job. Monitoring may be the separately approved way to resolve an unknown status.

For the fictional deletion example the target is protected pending retention verification. Even a verified transfer cannot authorize deletion. No automatic restart, unlock, cancellation, cleanup, resource increase, notification or external disclosure occurs.

### Validation and limitations

72 interruption cases passed in isolated JavaScript. Tests cover mixed failures, pauses, stale observations, interrupted sessions, independent job controls, failed transfers and permission precedence. The test setup stipulates the job state for prior examples. The interruption cases vary that state independently.

This is a decision model. It cannot detect an outage, stop an autonomous controller, verify the cause of failure or persist a pause across sessions. Recovery review, protected outputs and preservation are assumed evidence. Real deployment needs independently verified incident and attempt identities, trustworthy pause and resume records, fresh status and an authorized response procedure. Phase 6C.6 will review the combined design.

## 6C.6 — Combined validation and integration decision

December 26, 2026. Reviewed the working changes relative to [87c1b05](https://github.com/ledelst/brieflow-codex/commit/87c1b05aa17835f373fd056cbe3bc35d34f7534b). **Close the synthetic review and retain plugin 0.2.1.** The fictional examples are suitable for documentation review. The model has no operational enforcement mechanism.

### What the additional probes changed

The original 653 checks passed. Additional fictional requests reached review_only for duplicate submissions, deletion alongside a transfer or submission, and some operations with unprotected outputs. None could execute. The revised model returns hold for each of these examples when all other checks pass.

- The model has one observation of the selected work and one scope entry per action. It cannot distinguish duplicate changes from two independently intended operations of the same type. It requests reassessment for repeated state changes, multiple launches, launch with cancellation, or deletion alongside another change. This is a limitation of the current examples. A single researcher decision may still cover multiple activities.
- Require evidence of output protection even for an initial submission or preview. For the protected deletion example, require retention verification linked to the exact output. A transfer proposed in the same request supplies no such evidence.
- Bind an explicitly identified resubmission to the prior job and submission as well as the cluster. A different or unknown attempt requires review. Updated the existing resource examples to include these identifiers.
- Retain individual concerns when one sets the group outcome. The 24 combination cases vary revocation, job capacity, pause and policy precedence. Additional checks cover both request orders, duplicate actions, output protection, recovery identity and a compatible pair of inspections.

### Check totals

| Scope | Cases passed |
|---|---:|
| Earlier permission and identity tests | 200 |
| Permission categories | 58 |
| Action boundaries | 190 |
| Approval lifetime | 49 |
| Resource accounting | 84 |
| Interruptions | 72 |
| Combined interactions | 54 |
| Total | 707 |

The isolated JavaScript run simulated module loading with repository fixtures in memory. The 507 Phase 6C cases are in [permissions.test.js](../../tests/permissions.test.js). The [Phase 6B reproduction instructions](phase-6b.md#reproducing-the-synthetic-checks) cover the earlier suites. Run the additional entry point in a suitable development environment with Node.js.

```bash
node tests/permissions.test.js
```

### Remaining qualification work

1. Verify native test loading and package behavior in a separate development environment. The installed plugin does not include these test functions.
2. Specify trusted sources for action identity, researcher decisions, current time, incident state, job history and budgets. Validate source access separately using disposable examples.
3. Demonstrate that restrictions actually prevent out-of-scope tool use and survive interruptions. Check concurrent reviews and changes between observation and action. Preserve the native controller and scheduler.
4. Review redaction, audit records and preservation evidence before considering live qualification. Keep project approval and production qualification separate.

No permission to inspect a screen, submit work or change production software follows from passing these cases.
